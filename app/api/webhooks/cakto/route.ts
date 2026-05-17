import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import crypto from "crypto"

function verifySignature(payload: string, signature: string): boolean {
  const secret = process.env.CAKTO_WEBHOOK_SECRET!
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex")
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
}

export async function POST(req: NextRequest) {
  const payload = await req.text()
  const signature = req.headers.get("x-cakto-signature") ?? ""

  if (!verifySignature(payload, signature)) {
    return NextResponse.json({ error: "Assinatura inválida" }, { status: 401 })
  }

  const event = JSON.parse(payload)

  if (event.status !== "approved") {
    return NextResponse.json({ received: true })
  }

  // external_reference = "userId|credits"
  const ref: string = event.external_reference ?? ""
  const [userId, creditsStr] = ref.split("|")
  const credits = parseInt(creditsStr, 10)

  if (!userId || isNaN(credits)) {
    return NextResponse.json({ error: "Referência inválida" }, { status: 400 })
  }

  const transactionId: string = event.transaction_id ?? event.id

  const exists = await prisma.purchase.findFirst({
    where: { stripeId: transactionId },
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
          stripeId: transactionId,
          credits,
          amountBRL: Math.round((event.amount ?? 0) * 100),
        },
      }),
    ])
    console.log(JSON.stringify({ event: "cakto_payment_approved", userId, credits, transactionId }))
  }

  return NextResponse.json({ received: true })
}
