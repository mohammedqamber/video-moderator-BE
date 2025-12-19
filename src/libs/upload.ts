import multer from "multer";
import path from "path";
import fs from "fs";

const UPLOAD_DIR = "uploads";

// ensure folder exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  },
});

export const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024, //50mb
  },
  fileFilter: (_req, file, cb) => {
    // Reject non-video files
    if (!file.mimetype.startsWith("video/")) {
      cb(new Error("Only video files are allowed"));
    } else {
      cb(null, true);
    }
  },
});
