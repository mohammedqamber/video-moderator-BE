import { AppError } from "../../utils/AppError";
import { Video } from "./video.model";
import { v2 as cloudinary } from "cloudinary";

export const videoService = {
  create: async (file: Express.Multer.File, title?: string) => {
    console.log(file);

    const thumbnailUrl = cloudinary.url(file.filename, {
      resource_type: "video",
      format: "jpg",
      start_offset: 2, // frame at 2s
      width: 480,
      height: 270,
      crop: "fill",
    });

    return Video.create({
      title,
      filePath: file.path,
      fileId: file.filename,
      thumbnailUrl: thumbnailUrl,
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
