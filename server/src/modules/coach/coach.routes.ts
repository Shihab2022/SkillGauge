import express from "express";
import { optionalAuth } from "../../middlewares/auth";
import { aiCoachRateLimiter } from "../../middlewares/rateLimiter";
import { validate } from "../../middlewares/validate";
import { CoachController } from "./coach.controller";
import { analyzeCodeSchema } from "./coach.validation";

const router = express.Router();

router.post(
  "/analyze",
  aiCoachRateLimiter,
  optionalAuth,
  validate(analyzeCodeSchema),
  CoachController.analyze,
);

export const CoachRouter = router;
