import { NextFunction, Request, Response } from "express";
import { videoService } from "./video.service";
import { AppError } from "../../utils/AppError";
import { processVideo } from "./video.processor";

export const uploadVideo = async (req: Request, res: Response) => {
  if (!req.file) {
    throw new AppError("Video file is required", 400);
  }

  const video = await videoService.create(req.file, req.body.title);

  processVideo(video._id.toString());

  res.status(201).json(video);
};

export const getAllVideos = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const videos = await videoService.getAllVideos();

    res.status(200).json({
      success: false,
      data: videos,
    });
  } catch (err) {
    next(err);
  }
};
