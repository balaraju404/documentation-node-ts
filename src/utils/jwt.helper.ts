import crypto from "node:crypto"
import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken"
import { env } from "../config/environment.js"

const ALPHANUMERIC_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"

/**
 * Utility class for signing and verifying JSON Web Tokens (JWT).
 */
export class JwtHelper {

 /**
  * Generates a signed JWT string from the given payload.
  *
  * @param payload - The data to encode inside the JWT (object, string, or Buffer).
  * @param expiresIn - Optional token lifetime (e.g., `"15m"`, `"7d"`, or seconds as a number). Defaults to `env.JWT_EXPIRES_IN`.
  * @returns The signed JWT string.
  * @throws {Error} If `JWT_SECRET` is not configured in the environment.
  *
  * @example
  * const token = JwtHelper.generateToken({ userId: "123" }, "15m")
  */
 static generateToken(
  payload: string | Buffer | object,
  expiresIn: SignOptions["expiresIn"] = env.JWT_EXPIRES_IN as SignOptions["expiresIn"]
 ): string {
  if (!env.JWT_SECRET) throw new Error("JWT_SECRET is not configured")
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn })
 }

 /**
  * Verifies a JWT string and returns its decoded payload.
  *
  * @template T - Expected shape of the decoded JWT payload extending `JwtPayload`.
  * @param token - The signed JWT string to verify.
  * @returns The decoded and verified JWT payload.
  * @throws {Error} If `JWT_SECRET` is not configured or the decoded payload is a raw string.
  * @throws {jwt.JsonWebTokenError | jwt.TokenExpiredError} If the token signature is invalid or the token has expired.
  *
  * @example
  * interface AuthPayload extends JwtPayload {
  *   userId: string
  *   accessToken: string
  * }
  * const decoded = JwtHelper.verifyToken<AuthPayload>(token)
  */
 static verifyToken<T extends JwtPayload = JwtPayload>(token: string): T {
  if (!env.JWT_SECRET) throw new Error("JWT_SECRET is not configured")

  const decoded = jwt.verify(token, env.JWT_SECRET)
  if (typeof decoded === "string") throw new Error("Invalid token payload")

  return decoded as T
 }

 /**
  * Generates a cryptographically secure, unbiased alphanumeric string.
  *
  * @param length - Desired character length of the generated string. Defaults to 32.
  * @returns A random alphanumeric string.
  *
  * @example
  * const rawToken = JwtHelper.generateAlphanumericString(32)
  */
 static generateAlphanumericString(length = 32): string {
  let result = ""
  for (let i = 0; i < length; i++) {
   const randomIndex = crypto.randomInt(0, ALPHANUMERIC_CHARS.length)
   result += ALPHANUMERIC_CHARS[randomIndex]
  }
  return result
 }
}