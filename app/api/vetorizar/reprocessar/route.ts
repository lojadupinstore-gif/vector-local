import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { vectorizeImage } from "@/lib/vectorizer"
import { validarSVG } from "@/lib/gemini"
import { uploadToCloudinary } from "@/lib/cloudinary"
import { REPROCESS_COST } from "@/lib/credits"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const { jobId } = await req.json()
  const job = await prisma.job.findUnique({ where: { id: jobId } })

  if (!job || job.userId !== session.user.id) {
    return NextResponse.json({ error: "Job não encontrado" }, { status: 404 })
  }
  if (job.status !== "DONE") {
    return NextResponse.json({ error: "Job não está pronto para reprocessamento" }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user || user.credits < REPROCESS_COST) {
    return NextResponse.json({ error: "Créditos insuficientes" }, { status: 402 })
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { credits: { decrement: REPROCESS_COST } },
  })

  try {
    // Reprocessa com parâmetros mais conservadores (complexity forçada como "alta")
    const svgString = await vectorizeImage(job.inputUrl, job.useCase, "SUPERIOR", {
      colors: job.diagColors,
      complexity: "alta",
      hasGradient: job.diagHasGradient,
      hasNoise: job.diagHasNoise,
    })

    const uploadResult = await uploadToCloudinary(Buffer.from(svgString).toString("base64"), {
      folder: "vectorfy/outputs",
      public_id: `${jobId}_reprocess_${Date.now()}`,
      resource_type: "raw",
    })

    const validation = await validarSVG(job.inputUrl).catch(() => null)

    const updated = await prisma.job.update({
      where: { id: jobId },
      data: {
        outputSvgUrl: uploadResult.secure_url,
        valFidelity: validation?.fidelity ?? null,
        valEditability: validation?.editability ?? null,
        valPrintReady: validation?.printReady ?? null,
        valCutReady: validation?.cutReady ?? null,
        valIssues: validation?.issues ?? [],
      },
    })

    console.log(JSON.stringify({ event: "reprocessar_done", jobId, userId: user.id }))
    return NextResponse.json({ job: updated })
  } catch (error) {
    await prisma.user.update({
      where: { id: user.id },
      data: { credits: { increment: REPROCESS_COST } },
    })
    console.error(JSON.stringify({ event: "reprocessar_error", jobId, error: String(error) }))
    return NextResponse.json({ error: "Falha no reprocessamento — crédito devolvido" }, { status: 500 })
  }
}
