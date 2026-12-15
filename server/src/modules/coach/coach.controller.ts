import { Request, Response } from "express";
import httpStatus from "http-status";
import catchAsync from "../../helpers/catchAsync";
import sendResponse from "../../helpers/sendResponse";
import { analyzeCodeWithCoach } from "./coach.service";

const analyze = catchAsync(async (req: Request, res: Response) => {
  const result = await analyzeCodeWithCoach(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: "Code analysis completed",
    data: result,
  });
});

export const CoachController = {
  analyze,
};
