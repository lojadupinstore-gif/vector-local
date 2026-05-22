import { config } from "dotenv"
config({ path: ".env.local" })
config()

import { PrismaClient } from "@prisma/client"
import { PrismaLibSql } from "@prisma/adapter-libsql"

const dbUrl = process.env.DATABASE_URL ?? "file:./dev.db"
const adapter = new PrismaLibSql({ url: dbUrl })
const prisma = new PrismaClient({ adapter })

async function main() {
  await prisma.user.upsert({
    where: { id: "local-test-user" },
    update: {},
    create: {
      id: "local-test-user",
      email: "dev@local.dev",
      name: "Dev Local",
      credits: 100,
      plan: "FREE",
    },
  })
  console.log("Seed: usuário dev@local.dev criado com 100 créditos (id: local-test-user)")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
