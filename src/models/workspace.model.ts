import mongoose, { Schema, Document, Types } from "mongoose"
import { DB_ENTITIES } from "../config/collections.js"
import { WSStatus } from "../modules/workspace/workspace.validation.js"

export interface IWorkSpace extends Document {
 name: string
 desc: string
 isPrivate: boolean
 status: WSStatus
 createdBy: Types.ObjectId
 createdAt: Date
 updatedBy: Types.ObjectId
 updatedAt: Date
}

const workSpaceSchema = new Schema<IWorkSpace>(
 {
  name: {
   type: String,
   required: true,
   unique: true,
   trim: true
  },
  desc: {
   type: String,
   required: true,
   trim: true
  },
  isPrivate: {
   type: Boolean,
   required: true,
   default: true
  },
  status: {
   type: String,
   enum: Object.values(WSStatus),
   required: true
  },
  createdBy: {
   type: Schema.Types.ObjectId,
   ref: DB_ENTITIES.User.model,
   required: true
  },
  updatedBy: {
   type: Schema.Types.ObjectId,
   ref: DB_ENTITIES.User.model,
   required: false
  }
 },
 {
  timestamps: true
 }
)

export const WorkSpace = mongoose.model<IWorkSpace>(
 DB_ENTITIES.Workspace.model,
 workSpaceSchema,
 DB_ENTITIES.Workspace.collection
)