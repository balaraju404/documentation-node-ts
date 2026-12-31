import type { Request, Response, NextFunction } from "express"
import { ResponseHelper } from "../utils/response.helper.js"
import { AccessTokenService } from "../modules/access-token/access-token.service.js"

declare global {
 namespace Express {
  interface Request {
   auth?: AuthUser
  }
 }
}

export interface AuthUser {
 userId: string
 userName: string
}

export class AuthMiddleware {

 private accessTokenService = new AccessTokenService()

 private readonly publicRoutes = [
  { method: "POST", path: "/auth/register" },
  { method: "POST", path: "/auth/login" },
  { method: "GET", path: "/health" }
 ]

 private isPublicRoute(req: Request): boolean {
  return this.publicRoutes.some((route) => route.method === req.method && route.path === req.path)
 }

 authenticate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  // Skip authentication for public routes
  if (this.isPublicRoute(req)) {
   next()
   return
  }

  try {
   const authHeader = req.headers.authorization

   if (!authHeader?.startsWith("Bearer ")) {
    ResponseHelper.error(res, "Authentication required", 401)
    return
   }

   const token = authHeader.slice(7).trim()

   if (!token) {
    ResponseHelper.error(res, "Authentication token is missing", 401)
    return
   }

   const authUser = await this.accessTokenService.verify(token)

   req.auth = {
    userId: authUser.userId.toString(),
    userName: authUser.userName
   }

   next()
  } catch {
   ResponseHelper.error(res, "Invalid or expired token", 401)
  }
 }
}