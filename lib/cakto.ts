// Links de checkout gerados no painel da Cakto
// Cada produto tem um link fixo. Passamos external_reference via query string.

export const CREDIT_PACKS = [
  {
    id: "pack_10",
    credits: 10,
    priceBRL: 29.9,
    label: "10 créditos",
    checkoutUrl: process.env.CAKTO_URL_PACK10!,
  },
  {
    id: "pack_30",
    credits: 30,
    priceBRL: 59.9,
    label: "30 créditos",
    checkoutUrl: process.env.CAKTO_URL_PACK30!,
  },
  {
    id: "pack_100",
    credits: 100,
    priceBRL: 149.9,
    label: "100 créditos",
    checkoutUrl: process.env.CAKTO_URL_PACK100!,
  },
] as const

export const SUBSCRIPTION_PLANS = [
  {
    key: "STARTER",
    credits: 50,
    priceBRL: 47.9,
    label: "Starter",
    checkoutUrl: process.env.CAKTO_URL_STARTER!,
  },
  {
    key: "PRO",
    credits: 150,
    priceBRL: 89.9,
    label: "Pro",
    checkoutUrl: process.env.CAKTO_URL_PRO!,
  },
  {
    key: "STUDIO",
    credits: 400,
    priceBRL: 169.9,
    label: "Studio",
    checkoutUrl: process.env.CAKTO_URL_STUDIO!,
  },
] as const

export function buildCheckoutUrl(baseUrl: string, userId: string, credits: number): string {
  return `${baseUrl}?external_reference=${userId}|${credits}`
}
