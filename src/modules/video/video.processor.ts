import { getIO } from "../../socket";
import { Video } from "./video.model";

// helper to wait
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const processVideo = async (videoId: string) => {
  const io = getIO();

  // decide outcome (fake moderation)
  const finalStatus = Math.random() < 0.6 ? "safe" : "flagged";

  try {
    // mark as processing
    await Video.findByIdAndUpdate(videoId, {
      status: "processing",
      progress: 0,
    });

    const steps = [25, 50, 75, 100];

    for (let progress = 0; progress <= 100; progress++) {
      await sleep(80); // pretend work is happening

      await Video.findByIdAndUpdate(videoId, {
        progress,
        status: progress === 100 ? finalStatus : "processing",
      });

      // emit progress update
      io.emit("video-progress", {
        videoId,
        progress,
        status: progress === 100 ? finalStatus : "processing",
      });
    }
  } catch (err) {
    console.error("Video processing failed:", err);

    await Video.findByIdAndUpdate(videoId, {
      status: "failed",
    });
  }
};
