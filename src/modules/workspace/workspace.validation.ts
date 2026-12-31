import { z } from "zod"
import { mongoIdSchema } from "../../utils/validation.helper"

export enum WSStatus {
 Draft = "draft",
 Active = "active",
 Delete = "delete"
}

export const createSchema = z.object({
 name: z.string().trim().min(2).max(50),
 desc: z.string().trim().min(10).max(250),
 isPrivate: z.boolean().default(true),
 status: z.enum(WSStatus)
})

export const updateSchema = z.object({
 _id: mongoIdSchema,
 name: z.string().min(2).max(25).optional(),
 desc: z.string().min(10).max(100).optional(),
 isPrivate: z.boolean().optional(),
 status: z.enum(WSStatus).optional()
})

export const detailsSchema = z.object({
})

export type WSCreateInput = z.infer<typeof createSchema>
export type WSUpdateInput = z.infer<typeof updateSchema>
export type WSDetailsInput = z.infer<typeof detailsSchema>