import { AuthUser } from "../../middleware/auth.middleware.js"
import { WorkSpaceMember } from "../../models/workspace-member.model.js"
import type { WSMCreateInput } from "./workspace-member.validation.js"

export class WorkSpaceMemberService {

 async create(data: WSMCreateInput, authUser: AuthUser) {
  const { workSpaceId, userId, userName, status } = data

  const existingRec = await WorkSpaceMember.findOne({ workSpaceId, userId })
  if (existingRec) throw new Error("Workspace member already exists")

  const record = await WorkSpaceMember.create({
   workSpaceId,
   userId,
   userName,
   status,
   createdBy: authUser.userId
  })

  return { id: record._id }
 }
}