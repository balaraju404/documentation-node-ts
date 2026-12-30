import mongoose, { Schema, Document, Types } from "mongoose"
import { Collections } from "../config/collections.js"
import { AccessTokenStatus } from "../modules/access-token/access-token.validation.js"

export interface IAccessToken extends Document {
 userId: Types.ObjectId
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
   ref: "User", // Adjust if your User model is registered under a different name
   required: true,
   index: true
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
 "AccessToken",
 accessTokenSchema,
 Collections.AccessTokens
)