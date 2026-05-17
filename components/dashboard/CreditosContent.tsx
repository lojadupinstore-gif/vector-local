"use client"

import { useState } from "react"
import { Zap, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CREDIT_PACKS, PLANS, formatBRL } from "@/lib/credits"
import { toast } from "sonner"
import type { User, Purchase, Subscription } from "@/types"

const PLAN_FEATURES: Record<string, string[]> = {
  ESSENCIAL: ["40 créditos/mês", "Downloads por 90 dias", "Suporte por email"],
  PRO: ["100 créditos/mês", "Downloads por 90 dias", "Suporte prioritário", "API access"],
  STUDIO: ["250 créditos/mês", "Downloads ilimitados", "Suporte dedicado", "API access", "White-label"],
}

interface CreditosContentProps {
  user: User
  purchases: Purchase[]
  subscription: Subscription | null
}

export function CreditosContent({ user, purchases, subscription }: CreditosContentProps) {
  const [tab, setTab] = useState<"avulso" | "assinatura">("avulso")
  const [loading, setLoading] = useState<string | null>(null)

  async function handleComprar(packId?: string, planId?: string) {
    const productId = packId ?? planId ?? ""
    setLoading(productId)
    try {
      const res = await fetch("/api/creditos/checkout-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      window.location.href = data.url
    } catch (err) {
      toast.error(String(err))
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">Créditos</h1>
      </div>

      {/* Saldo */}
      <Card className="border-amber-500/20 bg-amber-500/5">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
            <Zap className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <p className="text-zinc-400 text-sm">Saldo atual</p>
            <p className="text-4xl font-bold text-amber-400">{user.credits}</p>
            <p className="text-zinc-500 text-xs">crédito{user.credits !== 1 ? "s" : ""}</p>
          </div>
          {subscription && (
            <div className="ml-auto text-right">
              <Badge variant="success">{subscription.plan} ativo</Badge>
              <p className="text-zinc-500 text-xs mt-1">
                Renova em {new Date(subscription.currentPeriodEnd).toLocaleDateString("pt-BR")}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tabs */}
      <div>
        <div className="inline-flex bg-zinc-900 border border-zinc-800 rounded-xl p-1 mb-6 gap-1">
          {(["avulso", "assinatura"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === t ? "bg-amber-500 text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t === "avulso" ? "Pacotes avulsos" : "Assinatura mensal"}
            </button>
          ))}
        </div>

        {tab === "avulso" ? (
          <div className="grid md:grid-cols-3 gap-4">
            {CREDIT_PACKS.map((pack) => (
              <Card key={pack.id} className="border-zinc-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-2xl font-bold text-amber-400">{pack.credits} créditos</CardTitle>
                  <p className="text-zinc-500 text-sm">{formatBRL(Math.round(pack.priceBRL / pack.credits))}/crédito</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-3xl font-bold text-zinc-100">{formatBRL(pack.priceBRL)}</p>
                  <Button
                    className="w-full"
                    variant="outline"
                    onClick={() => handleComprar(pack.id)}
                    disabled={loading === pack.id}
                  >
                    {loading === pack.id ? "Redirecionando..." : "Comprar"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4">
            {(["ESSENCIAL", "PRO", "STUDIO"] as const).map((planName) => {
              const plan = PLANS[planName]
              const isPro = planName === "PRO"
              const isActive = subscription?.plan === planName
              return (
                <Card key={planName} className={`border-zinc-800 ${isPro ? "border-amber-500/40 ring-1 ring-amber-500/10" : ""}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-zinc-100">{planName}</CardTitle>
                      <div className="flex gap-1">
                        {isPro && <Badge variant="default">Popular</Badge>}
                        {isActive && <Badge variant="success">Ativo</Badge>}
                      </div>
                    </div>
                    <p className="text-amber-400 font-bold text-2xl">
                      {formatBRL(plan.priceBRL!)}<span className="text-zinc-500 text-sm font-normal">/mês</span>
                    </p>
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
                    {!isActive && (
                      <Button
                        className="w-full"
                        onClick={() => handleComprar(undefined, planName)}
                        disabled={loading === planName}
                      >
                        {loading === planName ? "Redirecionando..." : `Assinar ${planName}`}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>

      {/* Extrato */}
      {purchases.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-zinc-100 mb-4">Extrato de compras</h2>
          <div className="rounded-xl border border-zinc-800 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-zinc-900 text-zinc-400 text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Data</th>
                  <th className="px-4 py-3 text-left">Créditos</th>
                  <th className="px-4 py-3 text-left">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {purchases.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-900/50">
                    <td className="px-4 py-3 text-zinc-400">{new Date(p.createdAt).toLocaleDateString("pt-BR")}</td>
                    <td className="px-4 py-3 text-emerald-400 font-medium">+{p.credits}</td>
                    <td className="px-4 py-3 text-zinc-300">{formatBRL(p.amountBRL)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
