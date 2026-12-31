import mongoose, { Schema, Document, Types } from "mongoose"
import { DB_ENTITIES } from "../config/collections.js"
import { WSMStatus } from "../modules/workspace-member/workspace-member.validation.js"

export interface IWorkSpaceMember extends Document {
 workSpaceId: Types.ObjectId
 userId: Types.ObjectId
 userName: string
 status: WSMStatus
 createdBy: Types.ObjectId
 createdAt: Date
 updatedBy: Types.ObjectId
 updatedAt: Date
}

const workSpaceMemberSchema = new Schema<IWorkSpaceMember>(
 {
  workSpaceId: {
   type: Schema.Types.ObjectId,
   ref: DB_ENTITIES.Workspace.model,
   required: true
  },
  userId: {
   type: Schema.Types.ObjectId,
   ref: DB_ENTITIES.User.model,
   required: true
  },
  userName: {
   type: String,
   required: true,
   trim: true
  },
  status: {
   type: String,
   enum: Object.values(WSMStatus),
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

export const WorkSpaceMember = mongoose.model<IWorkSpaceMember>(
 DB_ENTITIES.WorkspaceMember.model,
 workSpaceMemberSchema,
 DB_ENTITIES.WorkspaceMember.collection
)