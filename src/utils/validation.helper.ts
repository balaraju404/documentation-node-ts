import z from "zod"

export const mongoIdSchema = z
 .string()
 .trim()
 .regex(/^[a-f\d]{24}$/i, "Invalid MongoDB ObjectId")

export const userNameSchema = z.string().trim().min(2).max(25)