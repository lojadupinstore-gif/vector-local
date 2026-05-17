import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  const job = await prisma.job.findFirst({
    where: { id: jobId, userId: session.user.id },
  })

  if (!job) return NextResponse.json({ error: "Job não encontrado" }, { status: 404 })

  return NextResponse.json({ job })
}
