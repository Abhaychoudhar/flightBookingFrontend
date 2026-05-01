export function parseJwtPayload(token) {
  if (!token) return null;

  try {
    const [, payload] = token.split(".");
    return JSON.parse(atob(payload));
  } catch (error) {
    return null;
  }
}
