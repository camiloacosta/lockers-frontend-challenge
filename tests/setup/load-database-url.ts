import fs from "node:fs"
import path from "node:path"

/**
 * Loads DATABASE_URL from the file written by global-setup so test workers
 * can connect to the Testcontainers Postgres. Vitest runs globalSetup in a
 * separate process, so workers don't inherit its env; this file is the bridge.
 * Only runs when the file exists (i.e. when globalSetup has run).
 * See docs/adr/0015-testing-strategy.md § "Why we write the Testcontainers URL to a file".
 */
const urlFile = path.join(__dirname, ".database-url")
if (fs.existsSync(urlFile)) {
  process.env.DATABASE_URL = fs.readFileSync(urlFile, "utf8").trim()
}
