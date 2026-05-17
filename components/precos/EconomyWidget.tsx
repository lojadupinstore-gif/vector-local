"use client"

import { CREDIT_PACKS, SUBSCRIPTION_PLANS } from "@/lib/cakto"

type Props = {
  highlightedPlanKey?: "ESSENCIAL" | "PRO" | "STUDIO"
  onSelect?: (productId: string) => void
}

export function EconomyWidget({ highlightedPlanKey = "PRO", onSelect }: Props) {
  const avulsoPricePerCredit = 0.99

  const plans = SUBSCRIPTION_PLANS.map((plan) => {
    const equivalentAvulsoPrice = plan.credits * avulsoPricePerCredit
    const savings = equivalentAvulsoPrice - plan.priceBRL
    return { ...plan, equivalentAvulsoPrice, savings }
  })

  return (
    <div className="w-full">
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-2">
        Planos que economizam de verdade
      </h2>
      <p className="text-zinc-500 text-center mb-10">
        Pague menos por crédito assinando. Cancele quando quiser.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isHighlighted = plan.key === highlightedPlanKey
          return (
            <div
              key={plan.key}
              className={`rounded-2xl p-6 border transition-all ${
                isHighlighted
                  ? "border-amber-500 bg-zinc-900 text-white scale-[1.02] shadow-xl"
                  : "border-zinc-200 bg-white"
              }`}
            >
              {isHighlighted && (
                <span className="inline-block px-3 py-1 mb-3 bg-amber-500 text-zinc-900 text-xs font-semibold rounded-full">
                  Mais escolhido
                </span>
              )}

              <h3 className="text-xl font-semibold mb-1">{plan.label}</h3>
              <p className={`text-sm mb-4 ${isHighlighted ? "text-zinc-400" : "text-zinc-500"}`}>
                {plan.credits} créditos por mês
              </p>

              <div className="mb-1">
                <span className="text-4xl font-bold">
                  R$ {plan.priceBRL.toFixed(2).replace(".", ",")}
                </span>
                <span className={`text-sm ml-1 ${isHighlighted ? "text-zinc-400" : "text-zinc-500"}`}>
                  /mês
                </span>
              </div>

              <div className={`text-xs mb-5 ${isHighlighted ? "text-amber-400" : "text-amber-600"}`}>
                Equivale a R$ {plan.pricePerCredit.toFixed(2).replace(".", ",")} por crédito
              </div>

              <div
                className={`p-3 rounded-lg mb-5 text-sm ${isHighlighted ? "bg-zinc-800" : "bg-zinc-50"}`}
              >
                <div className="flex justify-between mb-1">
                  <span className={isHighlighted ? "text-zinc-400" : "text-zinc-500"}>
                    Avulso equivalente:
                  </span>
                  <span className="line-through">
                    R$ {plan.equivalentAvulsoPrice.toFixed(2).replace(".", ",")}
                  </span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Você economiza:</span>
                  <span className={isHighlighted ? "text-amber-400" : "text-amber-600"}>
                    R$ {plan.savings.toFixed(2).replace(".", ",")}/mês
                  </span>
                </div>
              </div>

              <button
                onClick={() => onSelect?.(plan.key)}
                className={`w-full py-3 rounded-lg font-medium transition ${
                  isHighlighted
                    ? "bg-amber-500 text-zinc-900 hover:bg-amber-400"
                    : "bg-zinc-900 text-white hover:bg-zinc-800"
                }`}
              >
                Assinar {plan.label}
              </button>

              <p className={`text-xs text-center mt-3 ${isHighlighted ? "text-zinc-500" : "text-zinc-400"}`}>
                Cancele quando quiser, sem multa
              </p>
            </div>
          )
        })}
      </div>

      <div className="mt-12 pt-8 border-t border-zinc-200">
        <h3 className="text-lg font-medium text-center mb-1">Prefere comprar avulso?</h3>
        <p className="text-zinc-500 text-sm text-center mb-6">Sem mensalidade — créditos não expiram</p>

        <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto">
          {CREDIT_PACKS.map((pack) => (
            <button
              key={pack.id}
              onClick={() => onSelect?.(pack.id)}
              className="border border-zinc-200 rounded-lg p-4 hover:border-zinc-400 transition text-left"
            >
              <div className="text-sm text-zinc-500 mb-1">{pack.credits} créditos</div>
              <div className="text-xl font-semibold">
                R$ {pack.priceBRL.toFixed(2).replace(".", ",")}
              </div>
              <div className="text-xs text-zinc-400 mt-1">
                R$ {pack.pricePerCredit.toFixed(2).replace(".", ",")}/crédito
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
