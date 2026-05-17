import { NextResponse } from "next/server"

export async function POST() {
  return NextResponse.json({ error: "Use /api/creditos/checkout-url" }, { status: 410 })
}
