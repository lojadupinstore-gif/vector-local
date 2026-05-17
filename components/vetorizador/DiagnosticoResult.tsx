"use client"

import { useState } from "react"
import { CheckCircle, XCircle, AlertTriangle, ShoppingCart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CREDIT_COSTS } from "@/lib/credits"
import { cn } from "@/lib/utils"
import type { Job, Quality, DiagnosticoResult as Diag } from "@/types"

const USE_CASE_LABELS: Record<string, string> = {
  LOGO: "Logo",
  CAMISETA: "Camiseta",
  ADESIVO: "Adesivo",
  CORTE: "Corte/Plotter",
  SUBLIMACAO: "Sublimação",
  PREMIUM: "Premium",
}

interface DiagnosticoResultProps {
  job: Job
  diagnostico: Diag
  userCredits: number
  onConfirm: (quality: Quality) => void
  onBuyCredits: () => void
  loading?: boolean
}

export function DiagnosticoResult({ job, diagnostico, userCredits, onConfirm, onBuyCredits, loading }: DiagnosticoResultProps) {
  const [selectedQuality, setSelectedQuality] = useState<Quality>(diagnostico.recommendedQuality)
  const cost = CREDIT_COSTS[selectedQuality]
  const hasCredits = userCredits >= cost

  const complexityWidth = { baixa: "w-1/3", media: "w-2/3", alta: "w-full" }

  return (
    <div className="grid md:grid-cols-2 gap-6 w-full max-w-3xl mx-auto">
      {/* Preview */}
      <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900/50">
        <img src={job.inputUrl} alt="Imagem original" className="w-full h-full object-contain max-h-80" />
      </div>

      {/* Análise */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-zinc-100">Análise da imagem</h3>
          <p className="text-zinc-400 text-sm mt-1">{diagnostico.summary}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="space-y-1">
            <span className="text-zinc-500">Tipo</span>
            <p className="text-zinc-200 capitalize">{diagnostico.type}</p>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500">Cores estimadas</span>
            <p className="text-zinc-200">{diagnostico.colors}</p>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500">Tem texto</span>
            <p className="text-zinc-200">{diagnostico.hasText ? "Sim" : "Não"}</p>
          </div>
          <div className="space-y-1">
            <span className="text-zinc-500">Tem fundo</span>
            <p className="text-zinc-200">{diagnostico.hasBackground ? "Sim" : "Não"}</p>
          </div>
          <div className="col-span-2 space-y-1">
            <span className="text-zinc-500">Complexidade</span>
            <div className="h-2 rounded-full bg-zinc-800 mt-1">
              <div className={cn("h-full rounded-full bg-amber-500", complexityWidth[diagnostico.complexity])} />
            </div>
            <span className="text-zinc-400 capitalize">{diagnostico.complexity}</span>
          </div>
        </div>

        {diagnostico.warnings.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-amber-400 text-sm font-medium flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" /> Avisos
            </p>
            {diagnostico.warnings.map((w, i) => (
              <p key={i} className="text-zinc-400 text-xs">• {w}</p>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-emerald-400 font-medium flex items-center gap-1 mb-1">
              <CheckCircle className="w-3 h-3" /> Compatível
            </p>
            {diagnostico.compatibleUseCases.map((uc) => (
              <Badge key={uc} variant="success" className="mr-1 mb-1 text-xs">{USE_CASE_LABELS[uc]}</Badge>
            ))}
          </div>
          {diagnostico.incompatibleUseCases.length > 0 && (
            <div>
              <p className="text-red-400 font-medium flex items-center gap-1 mb-1">
                <XCircle className="w-3 h-3" /> Incompatível
              </p>
              {diagnostico.incompatibleUseCases.map((uc) => (
                <Badge key={uc} variant="destructive" className="mr-1 mb-1 text-xs">{USE_CASE_LABELS[uc]}</Badge>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-zinc-300 text-sm font-medium">Qualidade de vetorização</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setSelectedQuality("PADRAO")}
              className={cn(
                "border-2 rounded-xl p-4 text-left transition-all",
                selectedQuality === "PADRAO"
                  ? "border-amber-500 bg-amber-500/10"
                  : "border-zinc-700 hover:border-zinc-500"
              )}
            >
              <div className="font-semibold text-zinc-100 mb-1">Padrão</div>
              <div className="text-2xl font-bold text-amber-400 mb-2">1 crédito</div>
              <ul className="text-sm text-zinc-400 space-y-1">
                <li>✓ Vetorização inteligente</li>
                <li>✓ Otimizado para seu uso</li>
                <li>✓ Entrega em ~30s</li>
              </ul>
            </button>

            <button
              onClick={() => setSelectedQuality("SUPERIOR")}
              className={cn(
                "border-2 rounded-xl p-4 text-left transition-all relative",
                selectedQuality === "SUPERIOR"
                  ? "border-amber-500 bg-amber-500/10"
                  : "border-amber-500/50 bg-amber-500/5 hover:bg-amber-500/10"
              )}
            >
              <span className="absolute -top-2 right-3 bg-amber-500 text-zinc-900 text-xs px-2 py-0.5 rounded-full font-semibold">
                Recomendado
              </span>
              <div className="font-semibold text-zinc-100 mb-1">Superior</div>
              <div className="text-2xl font-bold text-amber-400 mb-2">2 créditos</div>
              <ul className="text-sm text-zinc-300 space-y-1">
                <li>✓ Tudo do Padrão</li>
                <li>✓ Auditoria de qualidade por IA</li>
                <li>✓ Selo de pronto para impressão</li>
              </ul>
            </button>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          {hasCredits ? (
            <Button onClick={() => onConfirm(selectedQuality)} disabled={loading} className="flex-1">
              {loading ? "Vetorizando..." : `Vetorizar agora — ${cost} crédito${cost > 1 ? "s" : ""}`}
            </Button>
          ) : (
            <Button onClick={onBuyCredits} variant="outline" className="flex-1">
              <ShoppingCart className="w-4 h-4" />
              Comprar créditos ({userCredits}/{cost})
            </Button>
          )}
        </div>

        <p className="text-zinc-600 text-xs text-center">
          Saldo atual: {userCredits} crédito{userCredits !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  )
}
