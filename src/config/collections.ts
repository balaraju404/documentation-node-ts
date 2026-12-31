// 1. Single Source of Truth
export const DB_ENTITIES = {
 User: { model: "User", collection: "users" },
 AccessToken: { model: "AccessToken", collection: "access_tokens" },
 Workspace: { model: "Workspace", collection: "workspaces" },
 WorkspaceMember: { model: "WorkspaceMember", collection: "workspace_members" },
 Project: { model: "Project", collection: "projects" },
 ProjectMember: { model: "ProjectMember", collection: "project_members" }
} as const

// 2. Derived Types (Zero runtime cost)
export type DBModel = (typeof DB_ENTITIES)[keyof typeof DB_ENTITIES]["model"]
export type Collection = (typeof DB_ENTITIES)[keyof typeof DB_ENTITIES]["collection"]

// 3. Optional: Derived flat objects for clean, short imports
export const DBModels = {
 User: DB_ENTITIES.User.model,
 AccessToken: DB_ENTITIES.AccessToken.model,
 Workspace: DB_ENTITIES.Workspace.model,
 WorkspaceMember: DB_ENTITIES.WorkspaceMember.model,
 Project: DB_ENTITIES.Project.model,
 ProjectMember: DB_ENTITIES.ProjectMember.model
} as const

export const Collections = {
 Users: DB_ENTITIES.User.collection,
 AccessTokens: DB_ENTITIES.AccessToken.collection,
 Workspaces: DB_ENTITIES.Workspace.collection,
 WorkspaceMembers: DB_ENTITIES.WorkspaceMember.collection,
 Projects: DB_ENTITIES.Project.collection,
 ProjectMembers: DB_ENTITIES.ProjectMember.collection
} as const