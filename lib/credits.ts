import { Quality } from "@prisma/client"

export const CREDIT_COSTS: Record<Quality, number> = {
  RAPIDO: 1,
  PROFISSIONAL: 3,
  PREMIUM: 5,
}

export const PLANS: Record<string, { creditsOnSignup?: number; monthlyCredits: number; priceBRL?: number }> = {
  FREE: {
    creditsOnSignup: 1,
    monthlyCredits: 0,
  },
  STARTER: {
    priceBRL: 47.9,
    monthlyCredits: 50,
  },
  PRO: {
    priceBRL: 89.9,
    monthlyCredits: 150,
  },
  STUDIO: {
    priceBRL: 169.9,
    monthlyCredits: 400,
  },
}

export const CREDIT_PACKS = [
  { id: "pack_10", credits: 10, priceBRL: 2990 },
  { id: "pack_30", credits: 30, priceBRL: 5990 },
  { id: "pack_100", credits: 100, priceBRL: 14990 },
]

export function formatBRL(centavos: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(centavos / 100)
}
