import { Request, Response, NextFunction } from "express";
import AuthService from "@/modules/auth/auth.service";
import { StaffRole } from "@/db/enums";

const authService = new AuthService();

export const checkRole = (expected: StaffRole) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || ! req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const role = await authService.getRole(req.user.id);
    if (role !== expected) {
      return res.status(403).json({
        message: "You do not have permission for this action"
      });
    }

    next();
  };
};
