import { NextResponse } from "next/server"

export async function POST() {
  return NextResponse.json({ error: "Webhook migrado para /api/webhooks/cakto" }, { status: 410 })
}
