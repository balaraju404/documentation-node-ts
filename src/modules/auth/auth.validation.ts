import { z } from "zod"
import { userNameSchema } from "../../utils/validation.helper"

export const registerSchema = z.object({
 name: userNameSchema,
 email: z.email(),
 password: z.string().min(8)
})

export const loginSchema = z.object({
 email: z.email(),
 password: z.string().min(1)
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>