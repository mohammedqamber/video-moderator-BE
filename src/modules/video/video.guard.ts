import { Request, Response, NextFunction } from "express";
import { videoService } from "./video.service";

export const uploadGuard = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await videoService.hasActiveProcessingVideo();
    next(); // allow upload
  } catch (err) {
    next(err); // block BEFORE multer
  }
};
