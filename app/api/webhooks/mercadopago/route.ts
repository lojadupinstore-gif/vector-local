import { NextRequest, NextResponse } from "next/server"
import { mpPayment } from "@/lib/mercadopago"
import { prisma } from "@/lib/prisma"
import { sendMonthlyRenewalEmail } from "@/lib/resend"

export async function POST(req: NextRequest) {
  const body = await req.json()

  if (body.type === "payment" && body.data?.id) {
    const paymentId = body.data.id

    const payment = await mpPayment.get({ id: paymentId })

    if (payment.status === "approved" && payment.external_reference) {
      const [userId, , creditsStr] = payment.external_reference.split("|")
      const credits = parseInt(creditsStr, 10)

      if (!userId || isNaN(credits)) {
        return NextResponse.json({ error: "Referência inválida" }, { status: 400 })
      }

      const exists = await prisma.purchase.findFirst({
        where: { stripeId: String(paymentId) },
      })

      if (!exists) {
        await prisma.$transaction([
          prisma.user.update({
            where: { id: userId },
            data: { credits: { increment: credits } },
          }),
          prisma.purchase.create({
            data: {
              userId,
              stripeId: String(paymentId),
              credits,
              amountBRL: Math.round((payment.transaction_amount ?? 0) * 100),
            },
          }),
        ])
        console.log(JSON.stringify({ event: "mp_payment_approved", userId, credits, paymentId }))
      }
    }
  }

  if (body.type === "subscription_preapproval" && body.data?.id) {
    await handleSubscriptionRenewal(body.data.id)
  }

  return NextResponse.json({ received: true })
}

async function handleSubscriptionRenewal(preapprovalId: string) {
  const subscription = await prisma.subscription.findFirst({
    where: { stripeSubId: preapprovalId },
    include: { user: true },
  })

  if (subscription && subscription.status === "active") {
    await prisma.user.update({
      where: { id: subscription.userId },
      data: { credits: subscription.creditsPerMonth },
    })

    if (subscription.user.email) {
      sendMonthlyRenewalEmail(subscription.user.email, subscription.creditsPerMonth).catch(console.error)
    }

    console.log(JSON.stringify({ event: "mp_subscription_renewed", userId: subscription.userId, credits: subscription.creditsPerMonth }))
  }
}
