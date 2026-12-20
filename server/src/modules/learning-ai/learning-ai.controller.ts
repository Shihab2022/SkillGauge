import { Request, Response } from "express";
import httpStatus from "http-status";
import config from "../../config";
import catchAsync from "../../helpers/catchAsync";
import sendResponse from "../../helpers/sendResponse";
import { debugCodeError } from "./debugger.service";
import { diagnoseTestFailure } from "./diagnoser.service";
import { generateStudyRoadmap } from "./roadmap.service";
import { runSqlAssistant } from "./sql.service";
import { translateCodeSnippet } from "./translator.service";
import { runSocraticTutor } from "./tutor.service";

const getStatus = catchAsync(async (_req: Request, res: Response) => {
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: "AI learning status fetched",
    data: {
      enabled: config.ai.enabled,
      provider: config.ai.enabled ? config.ai.provider : "heuristic",
      model: config.ai.enabled ? config.ai.model : "offline-heuristic",
    },
  });
});

const tutor = catchAsync(async (req: Request, res: Response) => {
  const result = await runSocraticTutor(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: "Socratic tutor hint generated",
    data: result,
  });
});

const debugError = catchAsync(async (req: Request, res: Response) => {
  const result = await debugCodeError(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: "Error diagnosis completed",
    data: result,
  });
});

const translate = catchAsync(async (req: Request, res: Response) => {
  const result = await translateCodeSnippet(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: "Code translation completed",
    data: result,
  });
});

const sqlAssistant = catchAsync(async (req: Request, res: Response) => {
  const result = await runSqlAssistant(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: "SQL analysis completed",
    data: result,
  });
});

const diagnoseFailure = catchAsync(async (req: Request, res: Response) => {
  const result = await diagnoseTestFailure(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: "Test failure diagnosis completed",
    data: result,
  });
});

const roadmap = catchAsync(async (req: Request, res: Response) => {
  const result = await generateStudyRoadmap(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: "Personalized study roadmap generated",
    data: result,
  });
});

export const LearningAiController = {
  getStatus,
  tutor,
  debugError,
  translate,
  sqlAssistant,
  diagnoseFailure,
  roadmap,
};
