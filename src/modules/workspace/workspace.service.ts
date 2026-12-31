import { DB_ENTITIES } from "../../config/collections"
import { AuthUser } from "../../middleware/auth.middleware"
import { WorkSpace } from "../../models/workspace.model"
import { MongoHelper } from "../../utils/mongo.helper"
import { WorkSpaceMemberService } from "../workspace-member/workspace-member.service"
import { WSMStatus } from "../workspace-member/workspace-member.validation"
import type { WSCreateInput, WSDetailsInput, WSUpdateInput } from "./workspace.validation.js"

export class WorkSpaceService {

 private workSpaceMemberService = new WorkSpaceMemberService()

 async create(data: WSCreateInput, authUser: AuthUser) {
  const { name, desc, isPrivate, status } = data

  const existingRec = await WorkSpace.findOne({ name })
  if (existingRec) throw new Error("Workspace name already exists")

  const record = await WorkSpace.create({
   name,
   desc,
   isPrivate,
   status,
   createdBy: authUser.userId
  })

  await this.workSpaceMemberService.create({
   workSpaceId: record._id.toString(),
   userId: authUser.userId,
   userName: authUser.userName,
   status: WSMStatus.Active
  },
   authUser
  )

  return { id: record._id }
 }

 async update(data: WSUpdateInput, authUser: AuthUser) {
  const workspaceId = MongoHelper.toObjectId(data._id)
  const authUserId = MongoHelper.toObjectId(authUser.userId)

  // 1. Verify the workspace exists and belongs to the authenticated user
  const workspace = await WorkSpace.findOne({ _id: workspaceId, createdBy: authUserId })
  if (!workspace) throw new Error("Workspace not found or you do not have permission to update it")

  // 2. Build the update payload safely with strict typing
  const updatableFields: (keyof WSUpdateInput)[] = ["name", "desc", "isPrivate", "status"]
  const updateDoc: Partial<WSUpdateInput> = {}

  for (const field of updatableFields) {
   if (field in data) {
    updateDoc[field] = data[field] as any
   }
  }

  if (Object.keys(updateDoc).length === 0) throw new Error("No valid fields provided for update")

  // 3. Check for duplicate names (excluding the current workspace)
  if (updateDoc.name && updateDoc.name !== workspace.name) {
   const existingRec = await WorkSpace.findOne({
    name: updateDoc.name,
    _id: { $ne: workspaceId }
   })

   if (existingRec) throw new Error("Workspace name already exists")
  }

  // 4. Perform the update
  const updatedRecord = await WorkSpace.findByIdAndUpdate(
   workspaceId,
   { $set: { ...updateDoc, updatedBy: authUserId } },
   { new: true, runValidators: true }
  )

  return updatedRecord
 }

 async details(data: WSDetailsInput, authUser: AuthUser) {
  const userId = MongoHelper.toObjectId(authUser.userId)

  return await WorkSpace.aggregate([
   // 1. Join with the workspace members collection
   {
    $lookup: {
     from: DB_ENTITIES.WorkspaceMember.collection,
     let: { workspaceId: "$_id" },
     pipeline: [{ $match: { $expr: { $and: [{ $eq: ["$workspaceId", "$$workspaceId"] }, { $eq: ["$userId", userId] }] } } }],
     as: "userMembership"
    }
   },
   // 2. Keep workspaces that are public, owned by user, or where user is a member
   {
    $match: {
     $or: [
      { isPrivate: false },
      { createdBy: userId }, // Workspace creator/owner
      { userMembership: { $ne: [] } } // User exists in workspace members
     ]
    }
   },
   // 3. Clean up the temporary lookup array from the final output
   {
    $project: {
     userMembership: 0
    }
   }
  ])
 }
}