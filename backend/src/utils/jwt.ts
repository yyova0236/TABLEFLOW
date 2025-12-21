import jwt from "jsonwebtoken";
import {getJWTRefresh, getJWTAccess, getAccessExpiration, getRefreshExpiration} from "@/utils/envConsts";

export function generateAccessToken (id: string) {
  const exp = Number(getAccessExpiration());
  return jwt.sign({ id }, getJWTAccess(), { expiresIn: exp });
}

export function generateRefreshToken(id: string) {
  const exp = Number(getRefreshExpiration());
  return jwt.sign({ id }, getJWTRefresh(), { expiresIn: exp });
}

export const verifyAccessToken = (token: string): {id: string} => {
  if (!token) throw new Error("Token is required");
  try {
    return jwt.verify(token, getJWTAccess()) as { id: string };
  } catch (err) {
    throw new Error("Invalid or expired token");
  }
}

export const verifyRefreshToken = (token: string): {id: string} => {
  if (!token) throw new Error("Token is required");
  try {
    return jwt.verify(token, getJWTRefresh()) as { id: string };
  } catch (err) {
    throw new Error("Invalid or expired token");
  }
}