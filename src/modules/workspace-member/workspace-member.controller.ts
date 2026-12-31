import type { Request, Response } from "express"
import { WorkSpaceService } from "./workspace-member.service.js"
import { ResponseHelper } from "../../utils/response.helper.js"
import { User } from "../../models/user.model.js"

export class WorkSpaceController {
 private workSpaceService = new WorkSpaceService()

 create = async (req: Request, res: Response): Promise<void> => {
  try {
   const user = await this.workSpaceService.create(req.body)
   ResponseHelper.success(res, "Workspace created successfully", user)
  } catch (error) {
   const message = error instanceof Error ? error.message : "Workspace Creation failed"
   ResponseHelper.error(res, message, message === "Workspace already exists" ? 409 : 500)
  }
 }

 update = async (req: Request, res: Response): Promise<void> => {
  try {
   const result = await this.workSpaceService.login(req.body)
   ResponseHelper.success(res, "Workspace updated successfully", result)
  } catch (error) {
   const message = error instanceof Error ? error.message : "Workspace updation failed"
   ResponseHelper.error(res, message)
  }
 }

 details = async (req: Request, res: Response): Promise<void> => {
  try {
   const user = await User.findById(req.auth?.userId)
   if (!user) {
    ResponseHelper.error(res, "User not found", 404)
    return
   }

   ResponseHelper.success(res, "User fetched successfully", { id: user._id, name: user.name, email: user.email })
  } catch {
   ResponseHelper.error(res, "Unable to fetch user", 500)
  }
 }
}