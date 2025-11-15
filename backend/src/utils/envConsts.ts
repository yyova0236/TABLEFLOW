export const setApiVersion = (): string => {
  if (!process.env.API_VERSION) {
    console.error("ENV error: Missing API_VERSION. The application may not function correctly.");
    return "api/v1";
  }
  return process.env.API_VERSION;
}