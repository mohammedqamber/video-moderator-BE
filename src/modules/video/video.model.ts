import { Schema, model } from "mongoose";

const videoSchema = new Schema(
  {
    title: String,

    filePath: {
      type: String,
      required: true,
    },

    fileId: {
      type: String,
      requred: true,
    },

    thumbnailUrl: {
      type: String,
      required: true,
    },

    // authorId: {
    //   type: String,
    //   required: true,
    //   index: true,
    // },

    status: {
      type: String,
      enum: ["uploaded", "processing", "safe", "flagged"],
      default: "uploaded",
    },

    progress: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Video = model("Video", videoSchema);
