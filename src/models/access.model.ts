import mongoose, { Schema, Document, Types } from "mongoose"
import { DB_ENTITIES } from "../config/collections.js"
import { AccessTokenStatus } from "../modules/access-token/access-token.validation.js"

export interface IAccessToken extends Document {
 userId: Types.ObjectId
 userName: string
 accessToken: string
 status: AccessTokenStatus
 validDate: Date
 createdAt: Date
 updatedAt: Date
}

const accessTokenSchema = new Schema<IAccessToken>(
 {
  userId: {
   type: Schema.Types.ObjectId,
   ref: DB_ENTITIES.User.model,
   required: true,
   index: true
  },
  userName: {
   type: String,
   required: true,
   trim: true
  },
  accessToken: {
   type: String,
   required: true,
   unique: true,
   trim: true
  },
  status: {
   type: String,
   enum: Object.values(AccessTokenStatus),
   default: AccessTokenStatus.ACTIVE,
   required: true
  },
  validDate: {
   type: Date,
   required: true
  }
 },
 {
  timestamps: true
 }
)

export const AccessToken = mongoose.model<IAccessToken>(
 DB_ENTITIES.AccessToken.model,
 accessTokenSchema,
 DB_ENTITIES.AccessToken.collection
)