import dotenv from "dotenv"
import { createApp } from "./app.js"

dotenv.config()

const port = Number.parseInt(process.env.PORT ?? "4000", 10)

try {
  console.log("[v0] Starting FuelEU backend server...")
  const app = createApp()

  app.listen(port, "0.0.0.0", () => {
    console.log(`[v0] FuelEU backend listening on http://localhost:${port}`)
    console.log(`[v0] API available at:`)
    console.log(`     - http://localhost:${port}/health (health check)`)
    console.log(`     - http://localhost:${port}/routes (routes endpoint)`)
    console.log(`     - http://localhost:${port}/compliance (compliance endpoint)`)
    console.log(`     - http://localhost:${port}/banking (banking endpoint)`)
    console.log(`     - http://localhost:${port}/pools (pools endpoint)`)
  })

  process.on("unhandledRejection", (reason, promise) => {
    console.error("[v0] Unhandled Rejection at:", promise, "reason:", reason)
  })

  process.on("uncaughtException", (error) => {
    console.error("[v0] Uncaught Exception:", error)
    process.exit(1)
  })
} catch (error) {
  console.error("[v0] Failed to start server:", error)
  process.exit(1)
}
