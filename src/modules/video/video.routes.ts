import { Router } from "express";
import { getAllVideos, uploadVideo } from "./video.controller";
import { upload } from "../../libs/upload";
import { streamVideo } from "./video.stream";
import { uploadGuard } from "./video.guard";
import { attachUser } from "../../middlewares/auth.middleware";

const router = Router();

router.post("/upload", uploadGuard, upload.single("video"), uploadVideo);

router.get("/:id/stream", streamVideo);

router.post("/getAllVideos", getAllVideos);

export default router;
