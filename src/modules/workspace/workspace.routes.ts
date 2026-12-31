import { Router } from "express"
import { WorkSpaceController } from "./workspace.controller.js"
import { createSchema, updateSchema, detailsSchema } from "./workspace.validation.js"
import { ValidationMiddleware } from "../../middleware/validation.middleware.js"

const router = Router()
const workSpaceController = new WorkSpaceController()

router.post(
 "/create",
 ValidationMiddleware.validate(createSchema),
 workSpaceController.create
)

router.put(
 "/update",
 ValidationMiddleware.validate(updateSchema),
 workSpaceController.update
)

router.post(
 "/details",
 ValidationMiddleware.validate(detailsSchema),
 workSpaceController.details
)

export default router