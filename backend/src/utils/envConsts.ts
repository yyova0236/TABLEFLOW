import dotenv from 'dotenv';
dotenv.config();

export const getApiVersion = (): string => {
  if (!process.env.API_VERSION) {
    console.error("ENV error: Missing API_VERSION. The application may not function correctly.");
    return "/api/v1";
  }
  return `/api/v${process.env.API_VERSION}`;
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

export const getClientAddress = (): string => {
  if (!process.env.CLIENT) {
    console.error("ENV error: Missing CLIENT ADDRESS. The application may not function correctly.");
    return "http://localhost:4200";
  }
  return process.env.CLIENT;
}