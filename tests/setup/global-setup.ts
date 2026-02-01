import fs from "node:fs"
import path from "node:path"
import { execSync } from "node:child_process"

import {
  getDatabaseUrlFilePath,
  startPostgresContainer,
} from "./postgres-container"

export default async function globalSetup(): Promise<() => Promise<void>> {
  const { container, connectionUri } = await startPostgresContainer()

  // Workers run in a different process and don't inherit env; they read this file
  // in load-database-url.ts. See docs/adr/0015-testing-strategy.md.
  const urlFile = getDatabaseUrlFilePath()
  fs.writeFileSync(urlFile, connectionUri, "utf8")

  process.env.DATABASE_URL = connectionUri
  const projectRoot = path.resolve(__dirname, "../..")
  execSync("npx prisma migrate deploy", {
    cwd: projectRoot,
    env: { ...process.env, DATABASE_URL: connectionUri },
    stdio: "inherit",
  })

  return async () => {
    await container.stop()
    try {
      fs.unlinkSync(urlFile)
    } catch {
      // ignore if file already removed
    }
  }
}
