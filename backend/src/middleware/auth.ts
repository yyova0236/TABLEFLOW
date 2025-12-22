import { Request, Response, NextFunction } from "express";
import {verifyAccessToken} from "@/utils/jwt";


export const auth = async (req: Request, res: Response, next: NextFunction) => {
  const { accessToken } = req.cookies;

  if (!accessToken) return res.status(401).json({ message: "Unauthorized" });

  try {
    const payload = verifyAccessToken(accessToken!);
    req.user = {
      id: payload.id,
    };
    return next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};