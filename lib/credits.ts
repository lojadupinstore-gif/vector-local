import { Quality } from "@prisma/client"

export const CREDIT_COSTS: Record<Quality, number> = {
  PADRAO: 1,
  SUPERIOR: 2,
}

export const SIGNUP_FREE_CREDITS = 3
export const REPROCESS_COST = 1

export const PLANS: Record<string, { creditsOnSignup?: number; monthlyCredits: number; priceBRL?: number }> = {
  FREE: {
    creditsOnSignup: SIGNUP_FREE_CREDITS,
    monthlyCredits: 0,
  },
  ESSENCIAL: {
    priceBRL: 24.9,
    monthlyCredits: 40,
  },
  PRO: {
    priceBRL: 44.9,
    monthlyCredits: 100,
  },
  STUDIO: {
    priceBRL: 89.9,
    monthlyCredits: 250,
  },
}

export const CREDIT_PACKS = [
  { id: "pack_10", credits: 10, priceBRL: 990 },
  { id: "pack_30", credits: 30, priceBRL: 2490 },
  { id: "pack_50", credits: 50, priceBRL: 3990 },
]

export function formatBRL(centavos: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(centavos / 100)
}
