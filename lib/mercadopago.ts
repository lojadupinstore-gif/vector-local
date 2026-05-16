import { MercadoPagoConfig, Payment, PreApproval } from "mercadopago"

export const mp = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN!,
})

export const mpPayment = new Payment(mp)
export const mpPreApproval = new PreApproval(mp)

export const CREDIT_PACKS = [
  {
    id: "pack_10",
    credits: 10,
    priceBRL: 29.9,
    title: "10 créditos VectorFy",
    description: "Pacote avulso de 10 vetorizações",
  },
  {
    id: "pack_30",
    credits: 30,
    priceBRL: 59.9,
    title: "30 créditos VectorFy",
    description: "Pacote avulso de 30 vetorizações",
  },
  {
    id: "pack_100",
    credits: 100,
    priceBRL: 149.9,
    title: "100 créditos VectorFy",
    description: "Pacote avulso de 100 vetorizações",
  },
] as const

export const SUBSCRIPTION_PLANS = {
  STARTER: {
    planId: process.env.MP_PLAN_STARTER_ID!,
    credits: 50,
    priceBRL: 47.9,
    name: "Starter",
  },
  PRO: {
    planId: process.env.MP_PLAN_PRO_ID!,
    credits: 150,
    priceBRL: 89.9,
    name: "Pro",
  },
  STUDIO: {
    planId: process.env.MP_PLAN_STUDIO_ID!,
    credits: 400,
    priceBRL: 169.9,
    name: "Studio",
  },
} as const
