export enum UserRole {
  ADMIN = "admin",
  USER = "user",
}

export interface Session {
  userId: string
  role: UserRole
  version: number
}
