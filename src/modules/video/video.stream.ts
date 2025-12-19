import { Request, Response, NextFunction } from "express";
import { Video } from "./video.model";
import { AppError } from "../../utils/AppError";

export const streamVideo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const videoId = req.params.id;

    const video = await Video.findById(videoId);
    if (!video) {
      throw new AppError("Video not found", 404);
    }

    // 🔑 This should be your Cloudinary URL
    const cloudinaryUrl = video.filePath;

    if (!cloudinaryUrl) {
      throw new AppError("Video URL missing", 500);
    }

    // Redirect browser to Cloudinary
    return res.redirect(cloudinaryUrl);
  } catch (err) {
    next(err);
  }
};
