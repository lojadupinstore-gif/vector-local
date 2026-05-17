"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CREDIT_PACKS, PLANS, formatBRL } from "@/lib/credits"

const PLAN_FEATURES: Record<string, string[]> = {
  ESSENCIAL: ["40 créditos/mês", "Downloads por 90 dias", "Todos os casos de uso", "Suporte por email"],
  PRO: ["100 créditos/mês", "Downloads por 90 dias", "Todos os casos de uso", "Suporte prioritário", "API access"],
  STUDIO: ["250 créditos/mês", "Downloads ilimitados", "Todos os casos de uso", "Suporte dedicado", "API access", "White-label"],
}

export function LandingPricing() {
  const [tab, setTab] = useState<"avulso" | "assinatura">("avulso")

  return (
    <section id="precos" className="px-4 py-20 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">Preços simples e transparentes</h2>
        <p className="text-zinc-400 mt-4">Pague só pelo que usar, ou assine e economize.</p>

        <div className="inline-flex bg-zinc-900 border border-zinc-800 rounded-xl p-1 mt-6 gap-1">
          {(["avulso", "assinatura"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                tab === t ? "bg-amber-500 text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t === "avulso" ? "Créditos avulsos" : "Assinatura mensal"}
            </button>
          ))}
        </div>
      </div>

      {tab === "avulso" ? (
        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {CREDIT_PACKS.map((pack) => (
            <Card key={pack.id} className="border-zinc-800 hover:border-amber-500/30 transition-colors">
              <CardHeader className="pb-3">
                <CardTitle className="text-2xl font-bold text-amber-400">{pack.credits} créditos</CardTitle>
                <p className="text-zinc-400 text-sm">{formatBRL(Math.round(pack.priceBRL / pack.credits))}/crédito</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-3xl font-bold text-zinc-100">{formatBRL(pack.priceBRL)}</p>
                <Button variant="outline" className="w-full" asChild>
                  <a href="/login">Comprar</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {(["ESSENCIAL", "PRO", "STUDIO"] as const).map((planName) => {
            const plan = PLANS[planName]
            const isPro = planName === "PRO"
            return (
              <Card key={planName} className={`border-zinc-800 ${isPro ? "border-amber-500/50 ring-1 ring-amber-500/20" : ""}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-zinc-100">{planName}</CardTitle>
                    {isPro && <Badge variant="default">Popular</Badge>}
                  </div>
                  <p className="text-amber-400 font-bold text-3xl">{formatBRL(plan.priceBRL!)}<span className="text-zinc-500 text-base font-normal">/mês</span></p>
                  <p className="text-zinc-400 text-sm">{plan.monthlyCredits} créditos/mês</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {PLAN_FEATURES[planName].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button className={`w-full ${!isPro ? "variant-outline" : ""}`} asChild>
                    <a href="/login">Assinar {planName}</a>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </section>
  )
}
