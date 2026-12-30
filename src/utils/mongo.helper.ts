import mongoose, { Types } from "mongoose"

/**
 * Utility class for MongoDB ObjectId validation and conversion.
 */
export class MongoHelper {
 /**
  * Checks whether a given value is a valid 24-character MongoDB ObjectId.
  *
  * @param id - The value to validate.
  * @returns `true` if valid, otherwise `false`.
  */
 static isValidObjectId(id: string | Types.ObjectId): boolean {
  if (id instanceof Types.ObjectId) {
   return true
  }

  return typeof id === "string" && /^[a-f\d]{24}$/i.test(id.trim())
 }

 /**
  * Converts a string or ObjectId into a `mongoose.Types.ObjectId` instance.
  *
  * @param id - A valid 24-character hex string or existing `ObjectId`.
  * @returns A `mongoose.Types.ObjectId` instance.
  * @throws {Error} If the provided ID is not a valid MongoDB ObjectId.
  *
  * @example
  * const objectId = MongoHelper.toObjectId("65f1a2b3c4d5e6f7a8b9c0d1")
  */
 static toObjectId(id: string | Types.ObjectId): Types.ObjectId {
  if (id instanceof Types.ObjectId) {
   return id
  }

  const trimmed = id?.trim()
  if (!this.isValidObjectId(trimmed)) {
   throw new Error(`Invalid MongoDB ObjectId: "${id}"`)
  }

  return new mongoose.Types.ObjectId(trimmed)
 }

 /**
  * Safely converts an array of strings or ObjectIds into `mongoose.Types.ObjectId[]`.
  *
  * @param ids - Array of valid ID strings or ObjectIds.
  * @returns Array of `mongoose.Types.ObjectId` instances.
  * @throws {Error} If any ID in the array is invalid.
  */
 static toObjectIds(ids: Array<string | Types.ObjectId>): Types.ObjectId[] {
  return ids.map((id) => this.toObjectId(id))
 }
}