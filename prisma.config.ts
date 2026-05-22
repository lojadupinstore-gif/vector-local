import { config } from "dotenv"
import { defineConfig } from "prisma/config"

// Load .env.local first (local overrides), then .env as fallback
config({ path: ".env.local" })
config()

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env["DATABASE_URL"],
  },
})
