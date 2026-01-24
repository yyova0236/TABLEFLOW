import {Request, Response} from "express";
import {LoginRequest} from "./auth.types";
import AuthService from "./auth.service";
import {getNodeEnv} from "@/utils";
import {generateAccessToken, generateRefreshToken, verifyInviteToken, verifyRefreshToken} from "@/utils/jwt";
import {PasswordAlreadyExistsError, PasswordIsNotSetError, UserDoesNotExistError} from "@/utils/errors";
import { error } from "console";

export default class AuthController {
  private service = new AuthService();
  private isProduction = getNodeEnv() === "production";

  private setCookies(res: Response, name: string, token: string): void {
    res.cookie(name, token, {
      httpOnly: true,
      secure: this.isProduction,
      sameSite: this.isProduction ? "none" : "lax",
      path: "/"
    });
  }

  private clearCookies(res: Response, name: string): void {
    res.clearCookie(name, {
      httpOnly: true,
      secure: this.isProduction,
      sameSite: this.isProduction ? "none" : "lax",
      path: "/"
    });
  }

  async logout(req: Request, res: Response): Promise<Response> {
    try {
      this.clearCookies(res, "accessToken");
      this.clearCookies(res, "refreshToken");
      return res.status(200).json({message: "Logged out successfully"});
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
     return res.status(500).json({message});
    }
  }

  async login(req: Request, res: Response): Promise<Response> {
    try {
      const data: LoginRequest = req.body as LoginRequest;
      if (!data.email || !data.password || !data.role) return res.status(400).json({message: "Necessary data weren't provided"});

      const user = await this.service.login(data);
      if (user === null) return res.status(401).json({message: "Invalid email, password or role"});

      const accessToken = generateAccessToken(user.id);
      const refreshToken = generateRefreshToken(user.id);

      this.setCookies(res, "accessToken", accessToken);
      this.setCookies(res, "refreshToken", refreshToken);

      return res.status(200).json({...user});
    } catch (err: unknown) {
      console.error(err);
      if (err instanceof PasswordIsNotSetError) res.status(400).json({message: err.message});
      const message = err instanceof Error ? err.message : 'Unknown error';
      return res.status(500).json({message});
    }
  }

  async refresh(req: Request, res: Response): Promise<Response> {
    try {
      const { refreshToken } = req.cookies;
      const payload = verifyRefreshToken(refreshToken);

      const accessToken = generateAccessToken(payload.id);
      const newRefreshToken = generateRefreshToken(payload.id);

      this.setCookies(res, "accessToken", accessToken);
      this.setCookies(res, "refreshToken", newRefreshToken);

      return res.status(200).json({message: "Tokens are refreshed successfully"});
    } catch (err) {
      return res.status(401).json({message: "Unable to refresh tokens"});
    }
  }

  async setPassword(req: Request, res: Response): Promise<Response> {
    try {
      const token = req.query.token as string;
      const {password} = req.body;
      if (!token) return res.status(401).json({message: "Invalid token"});
      if (!password) return res.status(401).json({message: "Invalid password"});

      const {id} = verifyInviteToken(token);
      if (!id) return res.status(401).json({message: "Invalid token"});

      const user = await this.service.setPassword(id, token);

      const accessToken = generateAccessToken(id);
      const newRefreshToken = generateRefreshToken(id);

      this.setCookies(res, "accessToken", accessToken);
      this.setCookies(res, "refreshToken", newRefreshToken);

      return res.status(200).json({...user});
    } catch (err) {
      if (! (err instanceof Error)) return res.status(500).json({message: "Unexpected error"});
      if (err instanceof PasswordAlreadyExistsError)
        return res.status(400).json({message: "Password has already been set"});
      if (err instanceof UserDoesNotExistError)
        return res.status(400).json({message: "User does not exist"});
      return res.status(500).json({message: err.message});
    }
  }

  async changePassword(req: Request, res: Response): Promise<Response> {
    try {
      const id = req.user?.id;
      if (!id) return res.status(401).json({message: "User is not authorized"});
      const {currentPassword, newPassword} = req.body;

      if (!currentPassword) return res.status(400).json({message: "Invalid current password"});
      if (!newPassword) return res.status(400).json({message: "Invalid new password"});

      await this.service.changePassword(id, currentPassword, newPassword);

      return res.status(200).json({message: "Password changed successfully"});
    } catch (err) {
      if (! (err instanceof Error)) return res.status(500).json({message: "Unexpected error"});
      if (err instanceof UserDoesNotExistError) return res.status(400).json({message: "User does not exist"});
      return res.status(500).json({message: err.message});
    }
  }
}