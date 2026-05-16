import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { SUBSCRIPTION_PLANS } from "@/lib/mercadopago"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Não autorizado" }, { status: 401 })

  const { planKey } = await req.json()
  const plan = SUBSCRIPTION_PLANS[planKey as keyof typeof SUBSCRIPTION_PLANS]
  if (!plan) return NextResponse.json({ error: "Plano inválido" }, { status: 400 })

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user) return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 })

  const subscriptionUrl =
    `https://www.mercadopago.com.br/subscriptions/checkout?preapproval_plan_id=${plan.planId}` +
    `&external_reference=${session.user.id}|${planKey}|${plan.credits}` +
    `&payer_email=${encodeURIComponent(user.email)}`

  console.log(JSON.stringify({ event: "mp_subscription_redirect", userId: session.user.id, planKey }))
  return NextResponse.json({ subscriptionUrl })
}
