import path from "node:path"
import { PostgreSqlContainer } from "@testcontainers/postgresql"

const DATABASE_URL_FILE = path.join(__dirname, ".database-url")

export function getDatabaseUrlFilePath(): string {
  return DATABASE_URL_FILE
}

export async function startPostgresContainer(): Promise<{
  container: Awaited<ReturnType<PostgreSqlContainer["start"]>>
  connectionUri: string
}> {
  const container = await new PostgreSqlContainer("postgres:16-alpine").start()
  const connectionUri = container.getConnectionUri()
  return { container, connectionUri }
}
