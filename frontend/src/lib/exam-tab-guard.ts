"use client";

/**
 * Same-origin open-tab registry and browser-environment helpers for exam entry
 * and exam-hall locking.
 *
 * Uses both `BroadcastChannel` (instant join/leave notifications) and a
 * `localStorage` heartbeat map (resilient fallback across reloads/crashes) so
 * every SkillGauge tab can tell in real time when any other SkillGauge tab is
 * open, and automatically unlock the moment the user closes those tabs.
 */

export interface OpenTabInfo {
  id: string;
  path: string;
  title: string;
  updatedAt: number;
}

type PresenceMessage =
  | { type: "HELLO"; tab: OpenTabInfo }
  | { type: "PONG"; tab: OpenTabInfo }
  | { type: "PING"; fromId: string }
  | { type: "BYE"; tabId: string };

const STORAGE_KEY = "skillgauge:open-tabs:v1";
const CHANNEL_NAME = "skillgauge:tab-presence";
const HEARTBEAT_MS = 1500;
const STALE_AFTER_MS = 4500;

let cachedTabId: string | null = null;
let cachedChannel: BroadcastChannel | null = null;

export function getCurrentTabId(): string {
  if (cachedTabId) return cachedTabId;
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    cachedTabId = crypto.randomUUID();
  } else {
    cachedTabId = `tab-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
  return cachedTabId;
}

function getChannel(): BroadcastChannel | null {
  if (typeof window === "undefined" || typeof BroadcastChannel === "undefined") return null;
  if (!cachedChannel) {
    cachedChannel = new BroadcastChannel(CHANNEL_NAME);
  }
  return cachedChannel;
}

function readRegistry(now = Date.now()): Record<string, OpenTabInfo> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, OpenTabInfo>;
    const fresh: Record<string, OpenTabInfo> = {};
    for (const [id, entry] of Object.entries(parsed)) {
      if (entry && typeof entry.updatedAt === "number" && now - entry.updatedAt <= STALE_AFTER_MS) {
        fresh[id] = entry;
      }
    }
    return fresh;
  } catch {
    return {};
  }
}

function writeRegistry(map: Record<string, OpenTabInfo>): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or private-mode write failures; BroadcastChannel still operates.
  }
}

function currentTabSnapshot(pathOverride?: string): OpenTabInfo {
  const path =
    pathOverride ??
    (typeof window !== "undefined"
      ? `${window.location.pathname}${window.location.search}`
      : "/");
  const title = typeof document !== "undefined" && document.title ? document.title : path;
  return {
    id: getCurrentTabId(),
    path,
    title,
    updatedAt: Date.now(),
  };
}

export function getOtherOpenTabs(): OpenTabInfo[] {
  const selfId = getCurrentTabId();
  const map = readRegistry();
  return Object.values(map)
    .filter((entry) => entry.id !== selfId)
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

function postMessage(msg: PresenceMessage): void {
  try {
    getChannel()?.postMessage(msg);
  } catch {
    // Channel may be closed during teardown.
  }
}

/**
 * Registers this tab in the global presence registry and keeps it alive until
 * the tab is closed or navigated away. Mounted once at the app root (`Providers`).
 */
export function startTabPresenceAnnouncer(getPath: () => string): () => void {
  if (typeof window === "undefined") return () => undefined;

  const selfId = getCurrentTabId();

  const upsertSelf = () => {
    const now = Date.now();
    const map = readRegistry(now);
    const snap = currentTabSnapshot(getPath());
    map[selfId] = snap;
    writeRegistry(map);
    return snap;
  };

  const removeSelf = () => {
    const now = Date.now();
    const map = readRegistry(now);
    if (selfId in map) {
      delete map[selfId];
      writeRegistry(map);
    }
    postMessage({ type: "BYE", tabId: selfId });
  };

  const initialSnap = upsertSelf();
  postMessage({ type: "HELLO", tab: initialSnap });
  postMessage({ type: "PING", fromId: selfId });

  const channel = getChannel();
  const onMessage = (event: MessageEvent<PresenceMessage>) => {
    const msg = event.data;
    if (!msg) return;
    if (msg.type === "PING" && msg.fromId !== selfId) {
      const snap = upsertSelf();
      postMessage({ type: "PONG", tab: snap });
    } else if ((msg.type === "HELLO" || msg.type === "PONG") && msg.tab.id !== selfId) {
      const map = readRegistry();
      map[msg.tab.id] = { ...msg.tab, updatedAt: Date.now() };
      writeRegistry(map);
    } else if (msg.type === "BYE" && msg.tabId !== selfId) {
      const map = readRegistry();
      if (msg.tabId in map) {
        delete map[msg.tabId];
        writeRegistry(map);
      }
    }
  };
  channel?.addEventListener("message", onMessage);

  const heartbeat = window.setInterval(() => {
    upsertSelf();
  }, HEARTBEAT_MS);

  window.addEventListener("pagehide", removeSelf);
  window.addEventListener("beforeunload", removeSelf);

  return () => {
    window.clearInterval(heartbeat);
    window.removeEventListener("pagehide", removeSelf);
    window.removeEventListener("beforeunload", removeSelf);
    channel?.removeEventListener("message", onMessage);
    removeSelf();
  };
}

/**
 * Updates the current tab's recorded path immediately on client-side route
 * changes without waiting for the next heartbeat tick.
 */
export function updateCurrentTabPath(path: string): void {
  if (typeof window === "undefined") return;
  const selfId = getCurrentTabId();
  const map = readRegistry();
  const snap = currentTabSnapshot(path);
  map[selfId] = snap;
  writeRegistry(map);
  postMessage({ type: "HELLO", tab: snap });
}

/**
 * Subscribes to live changes in the list of *other* open SkillGauge tabs.
 * Returns both an unsubscribe callback and an imperative `ping()` helper.
 */
export function subscribeOtherTabs(onChange: (tabs: OpenTabInfo[]) => void): {
  unsubscribe: () => void;
  ping: () => void;
} {
  if (typeof window === "undefined") {
    return { unsubscribe: () => undefined, ping: () => undefined };
  }

  const selfId = getCurrentTabId();
  const memoryPeers = new Map<string, OpenTabInfo>();

  const emit = () => {
    const now = Date.now();
    const fromStorage = readRegistry(now);
    const merged = new Map<string, OpenTabInfo>();

    for (const [id, entry] of Object.entries(fromStorage)) {
      if (id !== selfId && now - entry.updatedAt <= STALE_AFTER_MS) {
        merged.set(id, entry);
      }
    }
    for (const [id, entry] of memoryPeers.entries()) {
      if (id !== selfId && now - entry.updatedAt <= STALE_AFTER_MS) {
        merged.set(id, entry);
      } else {
        memoryPeers.delete(id);
      }
    }

    onChange(Array.from(merged.values()).sort((a, b) => b.updatedAt - a.updatedAt));
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) emit();
  };

  const channel = getChannel();
  const onMessage = (event: MessageEvent<PresenceMessage>) => {
    const msg = event.data;
    if (!msg) return;
    if ((msg.type === "HELLO" || msg.type === "PONG") && msg.tab.id !== selfId) {
      memoryPeers.set(msg.tab.id, { ...msg.tab, updatedAt: Date.now() });
      emit();
    } else if (msg.type === "BYE" && msg.tabId !== selfId) {
      memoryPeers.delete(msg.tabId);
      const map = readRegistry();
      if (msg.tabId in map) {
        delete map[msg.tabId];
        writeRegistry(map);
      }
      emit();
    }
  };

  window.addEventListener("storage", onStorage);
  channel?.addEventListener("message", onMessage);

  const poll = window.setInterval(emit, HEARTBEAT_MS);
  const ping = () => {
    postMessage({ type: "PING", fromId: selfId });
    emit();
  };

  ping();

  return {
    unsubscribe: () => {
      window.clearInterval(poll);
      window.removeEventListener("storage", onStorage);
      channel?.removeEventListener("message", onMessage);
    },
    ping,
  };
}

export function isFullscreenSupported(): boolean {
  if (typeof document === "undefined") return false;
  return Boolean(
    document.fullscreenEnabled &&
      typeof document.documentElement?.requestFullscreen === "function",
  );
}

export async function enterExamFullscreen(): Promise<boolean> {
  if (typeof document === "undefined") return false;
  if (document.fullscreenElement) return true;
  if (!isFullscreenSupported()) return false;
  try {
    await document.documentElement.requestFullscreen();
    return Boolean(document.fullscreenElement);
  } catch {
    return false;
  }
}

export async function exitExamFullscreen(): Promise<void> {
  if (typeof document === "undefined") return;
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    }
  } catch {
    // Ignore errors when document is no longer active.
  }
}

/** Human-friendly label for a detected open tab path. */
export function describeOpenTab(tab: OpenTabInfo): string {
  const cleanPath = tab.path.split("?")[0] || "/";
  if (cleanPath === "/") return "Home page (/)";
  return cleanPath;
}
