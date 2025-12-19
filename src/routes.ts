import { Router } from "express";
import videoRoutes from "./modules/video/video.routes";

const router = Router();

router.use("/videos", videoRoutes);

export default router;
