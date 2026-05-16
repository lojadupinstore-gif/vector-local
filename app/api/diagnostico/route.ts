import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { analisarImagem } from "@/lib/gemini"
import { uploadToCloudinary } from "@/lib/cloudinary"
import { z } from "zod"
import type { UseCase } from "@/types"

const schema = z.object({
  imageBase64: z.string().min(1),
  useCase: z.enum(["LOGO", "CAMISETA", "ADESIVO", "CORTE", "SUBLIMACAO", "PREMIUM"]),
  userId: z.string().optional(),
})

// Rate limiting simples em memória (produção: usar Upstash Redis)
const ipRequests = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const window = 60 * 60 * 1000 // 1 hora
  const limit = 5

  const record = ipRequests.get(ip)
  if (!record || now > record.resetAt) {
    ipRequests.set(ip, { count: 1, resetAt: now + window })
    return true
  }
  if (record.count >= limit) return false
  record.count++
  return true
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown"

  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })
  }

  const { imageBase64, useCase, userId } = parsed.data

  // Rate limit só para usuários sem conta
  if (!userId && !checkRateLimit(ip)) {
    return NextResponse.json({ error: "Limite de diagnósticos por hora atingido" }, { status: 429 })
  }

  const start = Date.now()

  try {
    // Upload imagem original para Cloudinary
    const uploadResult = await uploadToCloudinary(imageBase64, {
      folder: "vectorfy/inputs",
    })

    // Criar Job no banco
    const job = await prisma.job.create({
      data: {
        userId: userId ?? "anonymous",
        status: "DIAGNOSING",
        useCase: useCase as UseCase,
        quality: "PROFISSIONAL",
        inputUrl: uploadResult.secure_url,
      },
    })

    // Diagnóstico via Gemini Flash
    const diag = await analisarImagem(imageBase64)

    // Atualizar Job com diagnóstico
    const updated = await prisma.job.update({
      where: { id: job.id },
      data: {
        status: "DIAGNOSED",
        diagType: diag.type,
        diagComplexity: diag.complexity,
        diagColors: diag.colors,
        diagHasText: diag.hasText,
        diagHasBg: diag.hasBackground,
        diagHasGradient: diag.hasGradient,
        diagHasNoise: diag.hasNoise,
        diagRisk: diag.risk,
        diagRecommended: diag.recommendedQuality,
        diagWarnings: diag.warnings,
        diagSummary: diag.summary,
        processingMs: Date.now() - start,
      },
    })

    console.log(JSON.stringify({ event: "diagnostico_done", jobId: job.id, userId, ms: Date.now() - start }))

    return NextResponse.json({ job: updated, diagnostico: diag })
  } catch (error) {
    console.error(JSON.stringify({ event: "diagnostico_error", error: String(error), ip }))
    return NextResponse.json({ error: "Falha no diagnóstico" }, { status: 500 })
  }
}
