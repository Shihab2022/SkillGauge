"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  enterExamFullscreen,
  exitExamFullscreen,
  getOtherOpenTabs,
  isFullscreenSupported,
  subscribeOtherTabs,
  type OpenTabInfo,
} from "@/lib/exam-tab-guard";

export interface ExamEnvironmentOptions {
  /** Whether monitoring listeners should be active. Defaults to true. */
  enabled?: boolean;
  /** Whether fullscreen + focus checks are required (used inside the exam hall). */
  requireFullscreen?: boolean;
}

export interface ExamEnvironmentState {
  otherTabs: OpenTabInfo[];
  otherTabCount: number;
  hasOtherTabs: boolean;
  isFullscreen: boolean;
  fullscreenSupported: boolean;
  isVisible: boolean;
  isFocused: boolean;
  /** True when no other SkillGauge tabs are open and this tab is visible. */
  readyToEnter: boolean;
  /** True when inside the exam hall requirements (tabs + visible + focus + fullscreen) are all met. */
  inExamHallCompliant: boolean;
  requestFullscreen: () => Promise<boolean>;
  exitFullscreen: () => Promise<void>;
  recheck: () => void;
}

/**
 * Tracks open same-origin SkillGauge tabs, tab visibility, window focus, and
 * browser fullscreen state for pre-exam entry gates and in-exam hall locks.
 */
export function useExamEnvironmentGuard(
  options: ExamEnvironmentOptions = {},
): ExamEnvironmentState {
  const { enabled = true, requireFullscreen = false } = options;

  const [otherTabs, setOtherTabs] = useState<OpenTabInfo[]>(() =>
    typeof window !== "undefined" ? getOtherOpenTabs() : [],
  );
  const [fullscreenSupported, setFullscreenSupported] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [isFocused, setIsFocused] = useState<boolean>(true);

  const pingRef = useRef<() => void>(() => undefined);

  const syncDomFlags = useCallback(() => {
    if (typeof document === "undefined") return;
    setFullscreenSupported(isFullscreenSupported());
    setIsFullscreen(Boolean(document.fullscreenElement));
    setIsVisible(document.visibilityState === "visible");
    setIsFocused(document.hasFocus());
  }, []);

  useEffect(() => {
    if (!enabled) return;

    syncDomFlags();
    const { unsubscribe, ping } = subscribeOtherTabs(setOtherTabs);
    pingRef.current = ping;

    const onVisibility = () => syncDomFlags();
    const onFocus = () => {
      syncDomFlags();
      ping();
    };
    const onBlur = () => syncDomFlags();
    const onFullscreenChange = () => syncDomFlags();

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onFocus);
    window.addEventListener("blur", onBlur);
    document.addEventListener("fullscreenchange", onFullscreenChange);

    return () => {
      unsubscribe();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [enabled, syncDomFlags]);

  const requestFullscreen = useCallback(async () => {
    const ok = await enterExamFullscreen();
    syncDomFlags();
    return ok;
  }, [syncDomFlags]);

  const exitFullscreen = useCallback(async () => {
    await exitExamFullscreen();
    syncDomFlags();
  }, [syncDomFlags]);

  const recheck = useCallback(() => {
    pingRef.current();
    syncDomFlags();
  }, [syncDomFlags]);

  const hasOtherTabs = otherTabs.length > 0;
  const readyToEnter = !hasOtherTabs && isVisible;
  const fullscreenOk = !requireFullscreen || !fullscreenSupported || isFullscreen;
  const inExamHallCompliant = !hasOtherTabs && isVisible && isFocused && fullscreenOk;

  return {
    otherTabs,
    otherTabCount: otherTabs.length,
    hasOtherTabs,
    isFullscreen,
    fullscreenSupported,
    isVisible,
    isFocused,
    readyToEnter,
    inExamHallCompliant,
    requestFullscreen,
    exitFullscreen,
    recheck,
  };
}
