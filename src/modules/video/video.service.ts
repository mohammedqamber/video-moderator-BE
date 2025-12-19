import { AppError } from "../../utils/AppError";
import { Video } from "./video.model";

export const videoService = {
  create: async (file: Express.Multer.File, title?: string) => {
    return Video.create({
      title,
      filePath: file.path,
      status: "uploaded",
      progress: 0,
    });
  },

  getAllVideos: async () => {
    return Video.find().sort({ createdAt: -1 });
  },

  hasActiveProcessingVideo: async () => {
    const video = await Video.findOne({ status: "processing" }).lean();
    if (video) {
      throw new AppError(
        "Another video is currently processing. Please wait.",
        409
      );
    }
  },
};
