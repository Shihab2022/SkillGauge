import express from "express";
import { optionalAuth } from "../../middlewares/auth";
import { aiLearningRateLimiter } from "../../middlewares/rateLimiter";
import { validate } from "../../middlewares/validate";
import { LearningAiController } from "./learning-ai.controller";
import {
  debugErrorSchema,
  diagnoseFailureSchema,
  sqlAssistantSchema,
  socraticTutorSchema,
  studyRoadmapSchema,
  translateCodeSchema,
} from "./learning-ai.validation";

const router = express.Router();

router.get("/status", LearningAiController.getStatus);

router.post(
  "/tutor",
  aiLearningRateLimiter,
  optionalAuth,
  validate(socraticTutorSchema),
  LearningAiController.tutor,
);

router.post(
  "/debug",
  aiLearningRateLimiter,
  optionalAuth,
  validate(debugErrorSchema),
  LearningAiController.debugError,
);

router.post(
  "/translate",
  aiLearningRateLimiter,
  optionalAuth,
  validate(translateCodeSchema),
  LearningAiController.translate,
);

router.post(
  "/sql",
  aiLearningRateLimiter,
  optionalAuth,
  validate(sqlAssistantSchema),
  LearningAiController.sqlAssistant,
);

router.post(
  "/diagnose-failure",
  aiLearningRateLimiter,
  optionalAuth,
  validate(diagnoseFailureSchema),
  LearningAiController.diagnoseFailure,
);

router.post(
  "/roadmap",
  aiLearningRateLimiter,
  optionalAuth,
  validate(studyRoadmapSchema),
  LearningAiController.roadmap,
);

export const LearningAiRouter = router;
