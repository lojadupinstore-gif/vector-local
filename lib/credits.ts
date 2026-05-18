import { Quality } from "@prisma/client"

export const CREDIT_COSTS: Record<Quality, number> = {
  PADRAO: 1,
  SUPERIOR: 2,
}

export const SIGNUP_FREE_CREDITS = 1
export const REPROCESS_COST = 1

export const PLANS: Record<string, { creditsOnSignup?: number; monthlyCredits: number; priceBRL?: number }> = {
  FREE: {
    creditsOnSignup: SIGNUP_FREE_CREDITS,
    monthlyCredits: 0,
  },
  STARTER: {
    priceBRL: 27.9,
    monthlyCredits: 15,
  },
  PRO: {
    priceBRL: 47.9,
    monthlyCredits: 50,
  },
  STUDIO: {
    priceBRL: 89.9,
    monthlyCredits: 120,
  },
}

// priceBRL in centavos for formatBRL
export const CREDIT_PACKS = [
  { id: "pack_1",   credits: 1,   priceBRL: 490,   label: "1 vetor avulso",     desc: "Para testar antes de comprometer",      hot: false },
  { id: "pack_10",  credits: 10,  priceBRL: 2990,  label: "Pacote 10 vetores",  desc: "Para uso ocasional",                    hot: false },
  { id: "pack_30",  credits: 30,  priceBRL: 5990,  label: "Pacote 30 vetores",  desc: "Equilíbrio entre preço e volume",       hot: true  },
  { id: "pack_100", credits: 100, priceBRL: 14990, label: "Pacote 100 vetores", desc: "Para quem revende em volume",           hot: false },
]

export function formatBRL(centavos: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(centavos / 100)
}
