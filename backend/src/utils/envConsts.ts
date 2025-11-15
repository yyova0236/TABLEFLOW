export const getApiVersion = (): string => {
  if (!process.env.API_VERSION) {
    console.error("ENV error: Missing API_VERSION. The application may not function correctly.");
    return "api/v1";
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