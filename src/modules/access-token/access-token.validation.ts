import { z } from "zod"
import { mongoIdSchema } from "../../utils/validation.helper.js"

export enum AccessTokenStatus {
 ACTIVE = "ACTIVE",
 EXPIRED = "EXPIRED",
 REVOKED = "REVOKED",
 SUSPENDED = "SUSPENDED"
}

export const generateAccessTokenSchema = z.object({
 userId: mongoIdSchema
})

export const tokenStringSchema = z.object({
 token: z.string().trim().min(1, "Access token is required")
})

export type GenerateAccessTokenInput = z.infer<typeof generateAccessTokenSchema>
export type TokenStringInput = z.infer<typeof tokenStringSchema>