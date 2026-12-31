import mongoose, { Schema, Document } from "mongoose"
import { DB_ENTITIES } from "../config/collections"

export interface IUser extends Document {
 name: string
 email: string
 password: string
 createdAt: Date
 updatedAt: Date
}

const userSchema = new Schema<IUser>(
 {
  name: {
   type: String,
   required: true,
   trim: true
  },

  email: {
   type: String,
   required: true,
   unique: true,
   lowercase: true,
   trim: true
  },

  password: {
   type: String,
   required: true,
   select: false
  }
 },
 {
  timestamps: true
 }
)

export const User = mongoose.model<IUser>(DB_ENTITIES.User.model, userSchema, DB_ENTITIES.User.collection)