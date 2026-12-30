import z from "zod"

export const mongoIdSchema = z
 .string()
 .trim()
 .regex(/^[a-f\d]{24}$/i, "Invalid MongoDB ObjectId")