import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { CREDIT_PACKS } from "@/lib/mercadopago"
import { prisma } from "@/lib/prisma"
import { MercadoPagoConfig, Preference } from "mercadopago"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  const { packId } = await req.json()
  const pack = CREDIT_PACKS.find((p) => p.id === packId)
  if (!pack) {
    return NextResponse.json({ error: "Pacote inválido" }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user) return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 })

  const mp = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN! })
  const preference = new Preference(mp)

  const result = await preference.create({
    body: {
      items: [
        {
          id: pack.id,
          title: pack.title,
          description: pack.description,
          quantity: 1,
          unit_price: pack.priceBRL,
          currency_id: "BRL",
        },
      ],
      payer: {
        email: user.email,
        name: user.name ?? undefined,
      },
      external_reference: `${session.user.id}|${pack.id}|${pack.credits}`,
      back_urls: {
        success: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?pagamento=sucesso`,
        failure: `${process.env.NEXT_PUBLIC_APP_URL}/creditos?pagamento=falha`,
        pending: `${process.env.NEXT_PUBLIC_APP_URL}/creditos?pagamento=pendente`,
      },
      auto_return: "approved",
      notification_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/mercadopago`,
      payment_methods: {
        excluded_payment_types: [],
        installments: 1,
      },
    },
  })

  console.log(JSON.stringify({ event: "mp_checkout_created", userId: session.user.id, packId }))
  return NextResponse.json({ checkoutUrl: result.init_point })
}
