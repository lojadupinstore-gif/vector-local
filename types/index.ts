import type { Job, User, Purchase, Subscription } from "@prisma/client"

export type { Job, User, Purchase, Subscription }

// Prisma enums como string literals — evita import de runtime de @prisma/client em client components
export type Plan = "FREE" | "STARTER" | "PRO" | "STUDIO"
export type JobStatus = "PENDING" | "DIAGNOSING" | "DIAGNOSED" | "PROCESSING" | "DONE" | "FAILED"
export type UseCase = "LOGO" | "CAMISETA" | "ADESIVO" | "CORTE" | "SUBLIMACAO" | "PREMIUM"
export type Quality = "PADRAO" | "SUPERIOR"

export interface DiagnosticoResult {
  type: "logo" | "ilustracao" | "estampa" | "lettering" | "icone" | "foto" | "misto"
  complexity: "baixa" | "media" | "alta"
  colors: number
  hasText: boolean
  hasBackground: boolean
  hasGradient: boolean
  hasNoise: boolean
  risk: "baixo" | "medio" | "alto"
  recommendedQuality: Quality
  compatibleUseCases: UseCase[]
  incompatibleUseCases: UseCase[]
  warnings: string[]
  summary: string
}

export interface CreditPack {
  id: string
  credits: number
  priceBRL: number
}

export interface PlanConfig {
  priceBRL?: number
  monthlyCredits: number
  creditsOnSignup?: number
}

export type JobWithUser = Job & { user: User }
