import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export const attachUser = (
  req: Request & { userId?: string },
  _res: Response,
  next: NextFunction
) => {
  const userId = req.headers["x-user-id"];

  if (!userId || typeof userId !== "string") {
    throw new AppError("Unauthorized", 401);
  }

  //  attaching to the request
  req.userId = userId;

  next();
};
