export const CREDIT_PACKS = [
  {
    id: "pack_10",
    credits: 10,
    priceBRL: 9.9,
    label: "10 créditos",
    pricePerCredit: 0.99,
    checkoutUrl: process.env.CAKTO_URL_PACK10!,
  },
  {
    id: "pack_30",
    credits: 30,
    priceBRL: 24.9,
    label: "30 créditos",
    pricePerCredit: 0.83,
    checkoutUrl: process.env.CAKTO_URL_PACK30!,
  },
  {
    id: "pack_50",
    credits: 50,
    priceBRL: 39.9,
    label: "50 créditos",
    pricePerCredit: 0.8,
    checkoutUrl: process.env.CAKTO_URL_PACK50!,
  },
] as const

export const SUBSCRIPTION_PLANS = [
  {
    key: "ESSENCIAL",
    credits: 40,
    priceBRL: 24.9,
    label: "Essencial",
    pricePerCredit: 0.62,
    checkoutUrl: process.env.CAKTO_URL_ESSENCIAL!,
    highlight: false,
  },
  {
    key: "PRO",
    credits: 100,
    priceBRL: 44.9,
    label: "Pro",
    pricePerCredit: 0.45,
    checkoutUrl: process.env.CAKTO_URL_PRO!,
    highlight: true,
  },
  {
    key: "STUDIO",
    credits: 250,
    priceBRL: 89.9,
    label: "Studio",
    pricePerCredit: 0.36,
    checkoutUrl: process.env.CAKTO_URL_STUDIO!,
    highlight: false,
  },
] as const

export function buildCheckoutUrl(baseUrl: string, userId: string, credits: number): string {
  return `${baseUrl}?external_reference=${userId}|${credits}`
}
