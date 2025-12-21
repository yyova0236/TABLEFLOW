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
