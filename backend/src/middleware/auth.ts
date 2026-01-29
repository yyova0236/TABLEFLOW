import { Request, Response, NextFunction } from "express";
import {verifyAccessToken} from "@/utils/jwt";

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { accessToken } = req.cookies;
    console.log(accessToken);
    const payload = verifyAccessToken(accessToken);
    req.user = {id: payload.id};
    return next();
  } catch (err) {
    console.log("Unauthorized", err)
    return res.status(401).json({ message: "Unauthorized" });
  }
};