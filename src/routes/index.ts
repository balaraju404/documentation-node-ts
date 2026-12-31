import { Router } from "express"
import authRoutes from "../modules/auth/auth.routes.js"
import workSpaceRoutes from "../modules/workspace/workspace.routes.js"

const apiRouter = Router()

apiRouter.use("/auth", authRoutes)
apiRouter.use("/ws", workSpaceRoutes)

// User routes
// apiRouter.use("/users", userRouter)

// Project routes
// apiRouter.use("/projects", projectRouter)

// Section routes
// apiRouter.use("/sections", sectionRouter)

// Documentation page routes
// apiRouter.use("/pages", pageRouter)

export default apiRouter