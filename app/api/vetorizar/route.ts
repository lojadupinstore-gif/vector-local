import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { vectorizeImage } from "@/lib/vectorizer"
import { uploadToCloudinary } from "@/lib/cloudinary"
import { CREDIT_COSTS } from "@/lib/credits"
import { sendJobDoneEmail, sendJobFailedEmail, sendLowCreditsEmail } from "@/lib/resend"
import { z } from "zod"
import type { Quality } from "@/types"

const schema = z.object({
  jobId: z.string(),
  quality: z.enum(["RAPIDO", "PROFISSIONAL", "PREMIUM"]),
})

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })
  }

  const { jobId, quality } = parsed.data
  const userId = session.user.id
  const creditCost = CREDIT_COSTS[quality as Quality]
  const start = Date.now()

  const job = await prisma.job.findFirst({ where: { id: jobId, userId } })
  if (!job) return NextResponse.json({ error: "Job não encontrado" }, { status: 404 })
  if (job.status !== "DIAGNOSED") {
    return NextResponse.json({ error: "Job não está pronto para vetorização" }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user || user.credits < creditCost) {
    return NextResponse.json({ error: "Créditos insuficientes" }, { status: 402 })
  }

  // Debitar créditos antes de processar
  await prisma.user.update({
    where: { id: userId },
    data: { credits: { decrement: creditCost } },
  })

  await prisma.job.update({
    where: { id: jobId },
    data: { status: "PROCESSING", quality: quality as Quality, creditsUsed: creditCost },
  })

  try {
    const svgString = await vectorizeImage(job.inputUrl, job.useCase, quality as Quality)

    const uploadResult = await uploadToCloudinary(Buffer.from(svgString).toString("base64"), {
      folder: "vectorfy/outputs",
      public_id: jobId,
      resource_type: "raw",
    })

    const updated = await prisma.job.update({
      where: { id: jobId },
      data: {
        status: "DONE",
        outputSvgUrl: uploadResult.secure_url,
        processingMs: Date.now() - start,
      },
    })

    const updatedUser = await prisma.user.findUnique({ where: { id: userId } })
    if (updatedUser && updatedUser.credits < 3 && user.email) {
      sendLowCreditsEmail(user.email, updatedUser.credits).catch(console.error)
    }

    if (user.email) {
      sendJobDoneEmail(user.email, jobId).catch(console.error)
    }

    console.log(JSON.stringify({ event: "vetorizar_done", jobId, userId, ms: Date.now() - start }))
    return NextResponse.json({ job: updated })
  } catch (error) {
    // Devolver créditos em caso de falha
    await prisma.user.update({
      where: { id: userId },
      data: { credits: { increment: creditCost } },
    })

    await prisma.job.update({
      where: { id: jobId },
      data: {
        status: "FAILED",
        errorMessage: String(error),
        processingMs: Date.now() - start,
      },
    })

    if (user.email) {
      sendJobFailedEmail(user.email).catch(console.error)
    }

    console.error(JSON.stringify({ event: "vetorizar_error", jobId, userId, error: String(error) }))
    return NextResponse.json({ error: "Falha na vetorização — créditos devolvidos" }, { status: 500 })
  }
}
