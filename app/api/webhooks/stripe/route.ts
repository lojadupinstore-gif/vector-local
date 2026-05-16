import { NextResponse } from "next/server"

export async function POST() {
  return NextResponse.json({ message: "Stripe substituído por MercadoPago" }, { status: 410 })
}
