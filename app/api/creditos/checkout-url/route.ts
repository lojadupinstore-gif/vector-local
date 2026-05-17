import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { CREDIT_PACKS, SUBSCRIPTION_PLANS, buildCheckoutUrl } from "@/lib/cakto"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  const { productId } = await req.json()
  const userId = session.user.id

  const pack = CREDIT_PACKS.find((p) => p.id === productId)
  if (pack) {
    return NextResponse.json({
      url: buildCheckoutUrl(pack.checkoutUrl, userId, pack.credits),
    })
  }

  const plan = SUBSCRIPTION_PLANS.find((p) => p.key === productId)
  if (plan) {
    return NextResponse.json({
      url: buildCheckoutUrl(plan.checkoutUrl, userId, plan.credits),
    })
  }

  return NextResponse.json({ error: "Produto inválido" }, { status: 400 })
}
