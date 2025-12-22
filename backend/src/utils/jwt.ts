import jwt from "jsonwebtoken";
import {
  getJWTRefresh,
  getJWTAccess,
  getAccessExpiration,
  getRefreshExpiration,
  getJWTInvite,
  getInviteExpiration
} from "@/utils/envConsts";
import {token} from "morgan";

export function generateAccessToken(id: string) {
  const exp = Number(getAccessExpiration());
  return jwt.sign({ id }, getJWTAccess(), { expiresIn: exp });
}

export function generateRefreshToken(id: string) {
  const exp = Number(getRefreshExpiration());
  return jwt.sign({ id }, getJWTRefresh(), { expiresIn: exp });
}

export function generateInviteToken(id: string) {
  const exp = Number(getInviteExpiration());
  return jwt.sign({ id }, getJWTInvite(), { expiresIn: exp });
}

export function verifyAccessToken(token: string): {id: string} {
  if (!token) throw new Error("Token is required");
  try {
    return jwt.verify(token, getJWTAccess()) as { id: string };
  } catch (err) {
    throw new Error("Invalid or expired token");
  }
}

export function verifyRefreshToken(token: string): {id: string} {
  if (!token) throw new Error("Token is required");
  try {
    return jwt.verify(token, getJWTRefresh()) as { id: string };
  } catch (err) {
    throw new Error("Invalid or expired token");
  }
}

export function verifyInviteToken(token: string): {id: string} {
  if (!token) throw new Error("Token is required");
  try {
    return jwt.verify(token, getJWTInvite()) as { id: string };
  } catch (err) {
    throw new Error("Invalid or expired token");
  }
}