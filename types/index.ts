import type { Job, User, Purchase, Subscription } from "@prisma/client"
import { Plan, JobStatus, UseCase, Quality } from "@prisma/client"

export type { Job, User, Purchase, Subscription }
export { Plan, JobStatus, UseCase, Quality }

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
