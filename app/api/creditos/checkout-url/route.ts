import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { CREDIT_PACKS, SUBSCRIPTION_PLANS } from "@/lib/cakto"

// Local mock: grants credits directly without going through Cakto payment
export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  const { productId } = await req.json()
  const userId = session.user.id

  const pack = CREDIT_PACKS.find((p) => p.id === productId)
  if (pack) {
    await prisma.user.update({
      where: { id: userId },
      data: { credits: { increment: pack.credits } },
    })
    console.log(`[mock-payment] ${pack.credits} créditos → usuário ${userId}`)
    return NextResponse.json({
      url: `/dashboard?mock_payment=ok&credits=${pack.credits}`,
      mock: true,
      creditsGranted: pack.credits,
    })
  }

  const plan = SUBSCRIPTION_PLANS.find((p) => p.key === productId)
  if (plan) {
    await prisma.user.update({
      where: { id: userId },
      data: { credits: { increment: plan.credits } },
    })
    console.log(`[mock-payment] plano ${plan.key} → ${plan.credits} créditos → usuário ${userId}`)
    return NextResponse.json({
      url: `/dashboard?mock_payment=ok&plan=${plan.key}`,
      mock: true,
      creditsGranted: plan.credits,
    })
  }

  return NextResponse.json({ error: "Produto inválido" }, { status: 400 })
}
