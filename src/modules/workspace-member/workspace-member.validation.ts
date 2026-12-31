import { z } from "zod"
import { mongoIdSchema, userNameSchema } from "../../utils/validation.helper"

export enum WSMStatus {
 Active = "active",
 Delete = "delete"
}

export const createSchema = z.object({
 workSpaceId: mongoIdSchema,
 userId: mongoIdSchema,
 userName: userNameSchema,
 status: z.enum(WSMStatus)
})

export type WSMCreateInput = z.infer<typeof createSchema>