import type { Request, Response } from "express"
import { WorkSpaceService } from "./workspace.service.js"
import { ResponseHelper } from "../../utils/response.helper.js"

export class WorkSpaceController {
 private workSpaceService = new WorkSpaceService()

 create = async (req: Request, res: Response): Promise<void> => {
  try {
   const authUser = req.auth
   if (!authUser) {
    ResponseHelper.error(res, "Unauthorised access", 401)
   } else {
    const user = await this.workSpaceService.create(req.body, authUser)
    ResponseHelper.success(res, "Workspace created successfully", user)
   }
  } catch (error) {
   const message = error instanceof Error ? error.message : "Workspace Creation failed"
   ResponseHelper.error(res, message, message === "Workspace already exists" ? 409 : 500)
  }
 }

 update = async (req: Request, res: Response): Promise<void> => {
  try {
   const authUser = req.auth
   if (!authUser) {
    ResponseHelper.error(res, "Unauthorized access", 401)
    return
   }

   const result = await this.workSpaceService.update(req.body, authUser)
   ResponseHelper.success(res, "Workspace updated successfully", result)
  } catch (error) {
   const message = error instanceof Error ? error.message : "Workspace update failed"
   ResponseHelper.error(res, message, 400)
  }
 }

 details = async (req: Request, res: Response): Promise<void> => {
  try {
   const authUser = req.auth
   if (!authUser) {
    ResponseHelper.error(res, "Unauthorised access", 401)
   } else {
    const user = await this.workSpaceService.details(req.body, authUser)
    ResponseHelper.success(res, "Workspace detail fetched successfully", user)
   }
  } catch (error) {
   const message = error instanceof Error ? error.message : "Failed to fetch workspace details."
   ResponseHelper.error(res, message)
  }
 }
}