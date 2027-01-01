import { decodeJwt } from "jose";

export const SESSION_COOKIE = "my-portfolio-token";

/** Value of `reason` in the sign-in address when the session ended. */
export const SESSION_EXPIRED = "session-expired";

const readExpiration = (token: string) => {
  try {
    return decodeJwt(token).exp;
  } catch {
    return undefined;
  }
};

export const getSessionExpiration = (token: string) => {
  const expiration = readExpiration(token);
  return expiration === undefined ? undefined : new Date(expiration * 1000);
};

/**
 * Tells if it makes sense to open the private area. It only guides navigation:
 * the signature is checked by the API, which is responsible for authorization.
 */
export const isSessionActive = (
  token: string | undefined,
  now = new Date()
) => {
  if (!token) return false;
  const expiration = getSessionExpiration(token);
  return expiration !== undefined && expiration > now;
};
