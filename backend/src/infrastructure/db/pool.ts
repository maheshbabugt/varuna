import pg from "pg"
import dotenv from "dotenv"

dotenv.config()

const { Pool } = pg

if (!process.env.DATABASE_URL) {
  console.error("[v0] ERROR: DATABASE_URL is not set in .env file")
  console.error("[v0] Please create a .env file in the backend folder with DATABASE_URL")
  process.exit(1)
}

export const db = new Pool({
  connectionString: process.env.DATABASE_URL,
})

db.on("error", (err) => {
  console.error("[v0] Database pool error:", err)
})
