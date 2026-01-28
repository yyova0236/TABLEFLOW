import dotenv from 'dotenv';
import type { StringValue } from "ms";
dotenv.config();

export const getApiVersion = (): string => {
  if (!process.env.API_VERSION) {
    console.error("ENV error: Missing API_VERSION. The application may not function correctly.");
    return "/api/v1";
  }

  return process.env.API_VERSION;
}

export const getPort = (): string => {
  if (!process.env.PORT) {
    console.error("ENV error: Missing PORT. The application may not function correctly.");
    return "3000";
  }
  return process.env.PORT;
}

export const getDatabase = (): string => {
  if (!process.env.DATABASE) {
    console.error("ENV error: Missing DATABASE. The application may not function correctly.");
    return "mongodb://mongo:27017/tableflow";
  }
  return process.env.DATABASE;
}

export const getServerAddress = (): string => {
  if (!process.env.SERVER) {
    console.error("ENV error: Missing SERVER ADDRESS. The application may not function correctly.");
    return "http://localhost:3000";
  }
  return process.env.SERVER;
}

export const getClientAddress = (): string => {
  if (!process.env.CLIENT) {
    console.error("ENV error: Missing CLIENT ADDRESS. The application may not function correctly.");
    return "http://localhost:4200";
  }
  return process.env.CLIENT;
}

export const getNodeEnv = (): string => {
  if (!process.env.NODE_ENV) {
    console.error("ENV error: Missing NODE ENV. The application may not function correctly.");
    return "development";
  }
  return process.env.NODE_ENV;
}

export const getJWTAccess = (): string => {
  const secret = process.env.JWT_ACCESS_SECRET;
  if (!secret) throw new Error("ENV error: JWT_ACCESS_SECRET is missing");
  return secret;
}

export const getJWTRefresh = (): string => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) throw new Error("ENV error: JWT_REFRESH_SECRET is missing");
  return secret;
}

export const getJWTInvite = (): string => {
  const invite = process.env.JWT_INVITE;
  if (!invite) throw new Error("ENV error: JWT_INVITE is missing");
  return invite;
}

export const getAccessExpiration = (): StringValue => {
  const exp = process.env.JWT_ACCESS_EXPIRATION;
  if (!exp) throw new Error("ENV error: JWT_ACCESS_EXPIRATION is missing");
  return exp as StringValue;
}

export const getRefreshExpiration = (): StringValue => {
  const exp = process.env.JWT_REFRESH_EXPIRATION;
  if (!exp) throw new Error("ENV error: JWT_REFRESH_EXPIRATION is missing");
  return exp as StringValue;
}

export const getInviteExpiration = (): StringValue => {
  const exp = process.env.JWT_INVITE_EXPIRATION;
  if (!exp) throw new Error("ENV error: JWT_INVITE_EXPIRATION is missing");
  return exp as StringValue;
}