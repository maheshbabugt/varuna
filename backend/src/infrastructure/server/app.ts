import express from "express"
import cors from "cors"
import { routesRouter } from "../../adapters/inbound/http/routesRouter.js"
import { complianceRouter } from "../../adapters/inbound/http/complianceRouter.js"
import { bankingRouter } from "../../adapters/inbound/http/bankingRouter.js"
import { poolsRouter } from "../../adapters/inbound/http/poolsRouter.js"

export function createApp() {
  const app = express()

  const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
    "http://0.0.0.0:5173",
  ]

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true)
        } else {
          callback(new Error("Not allowed by CORS"))
        }
      },
      credentials: true,
    }),
  )
  app.use(express.json())

  app.get("/", (_req, res) => {
    res.json({ message: "FuelEU Maritime Compliance Backend", version: "1.0.0" })
  })

  app.get("/health", (_req, res) => {
    console.log("[v0] Health check requested")
    res.json({ status: "ok" })
  })

  app.use(
    "/routes",
    (req, _res, next) => {
      console.log(`[v0] Routes endpoint: ${req.method} ${req.path}`)
      next()
    },
    routesRouter,
  )

  app.use(
    "/compliance",
    (req, _res, next) => {
      console.log(`[v0] Compliance endpoint: ${req.method} ${req.path}`)
      next()
    },
    complianceRouter,
  )

  app.use(
    "/banking",
    (req, _res, next) => {
      console.log(`[v0] Banking endpoint: ${req.method} ${req.path}`)
      next()
    },
    bankingRouter,
  )

  app.use(
    "/pools",
    (req, _res, next) => {
      console.log(`[v0] Pools endpoint: ${req.method} ${req.path}`)
      next()
    },
    poolsRouter,
  )

  app.use(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    (err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
      // Basic error handler
      console.error(err)
      res.status(400).json({ error: err.message ?? "Unexpected error" })
    },
  )

  return app
}
