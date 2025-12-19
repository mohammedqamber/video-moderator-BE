import fs from "fs";
import path from "path";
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

    const videoPath = path.resolve(video.filePath);

    if (!fs.existsSync(videoPath)) {
      throw new AppError("Video file not found on server", 404);
    }

    const range = req.headers.range;
    if (!range) {
      throw new AppError("Range header is required", 416);
    }

    const videoSize = fs.statSync(videoPath).size;
    const CHUNK_SIZE = 1 * 1024 * 1024; // 1MB

    const start = Number(range.replace(/\D/g, ""));
    const end = Math.min(start + CHUNK_SIZE, videoSize - 1);

    const contentLength = end - start + 1;

    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${videoSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": contentLength,
      "Content-Type": "video/mp4",
    });

    const stream = fs.createReadStream(videoPath, { start, end });

    stream.on("error", (err) => {
      next(err);
    });

    stream.pipe(res);
  } catch (err) {
    next(err);
  }
};
