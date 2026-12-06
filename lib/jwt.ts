// token helper functions
import jwt from "jsonwebtoken";
import assert from "node:assert";

export const COOKIE_NAME = "token";
export const TOKEN_MAX_AGE = 60 * 60; // 1 hour, in seconds

// what we put inside the token
export type AuthPayload = {
  id: string;
  username: string;
};

// get JWT_SECRET from .env.local
function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  assert(
    secret,
    "Please define the JWT_SECRET environment variable inside .env.local",
  );
  return secret;
}

// sign payload with JWT_SECRET
export function signToken(payload: AuthPayload): string {
  return jwt.sign(payload, getSecret(), { expiresIn: TOKEN_MAX_AGE });
}

// return payload if signed token is valid, otherwise null
export function verifyToken(token: string): AuthPayload | null {
  const secret = getSecret();
  try {
    const decoded = jwt.verify(token, secret);
    // jwt.verify can also return a plain string, but we sign objects
    if (typeof decoded === "string") return null;
    return { id: decoded.id, username: decoded.username };
  } catch {
    // bad signature, expired, malformed. ...
    return null;
  }
}
