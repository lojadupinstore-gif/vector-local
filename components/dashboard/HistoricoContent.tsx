"use client"

import { useState } from "react"
import { Download, CheckCircle, XCircle, Clock, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Job, Plan } from "@/types"

const STATUS_LABELS: Record<string, { label: string; variant: "secondary" | "warning" | "success" | "destructive" }> = {
  PENDING: { label: "Pendente", variant: "secondary" },
  DIAGNOSING: { label: "Analisando", variant: "warning" },
  DIAGNOSED: { label: "Aguardando", variant: "warning" },
  PROCESSING: { label: "Processando", variant: "warning" },
  DONE: { label: "Pronto", variant: "success" },
  FAILED: { label: "Falhou", variant: "destructive" },
}

const USE_CASE_LABELS: Record<string, string> = {
  LOGO: "Logo", CAMISETA: "Camiseta", ADESIVO: "Adesivo",
  CORTE: "Corte", SUBLIMACAO: "Sublimação", PREMIUM: "Premium",
}

const QUALITY_LABELS: Record<string, string> = {
  RAPIDO: "Rápido", PROFISSIONAL: "Profissional", PREMIUM: "Premium",
}

const EXPIRY_DAYS: Record<Plan, number> = {
  FREE: 30, STARTER: 90, PRO: 90, STUDIO: 90,
}

interface HistoricoContentProps {
  jobs: Job[]
  userPlan: Plan
}

export function HistoricoContent({ jobs, userPlan }: HistoricoContentProps) {
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterUseCase, setFilterUseCase] = useState<string>("all")

  const expiryDays = EXPIRY_DAYS[userPlan]

  function getDaysLeft(createdAt: Date): number {
    const diff = new Date(createdAt).getTime() + expiryDays * 86400000 - Date.now()
    return Math.max(0, Math.ceil(diff / 86400000))
  }

  const filtered = jobs.filter((job) => {
    if (filterStatus !== "all" && job.status !== filterStatus) return false
    if (filterUseCase !== "all" && job.useCase !== filterUseCase) return false
    return true
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">Histórico</h1>
        <p className="text-zinc-400 text-sm mt-1">{jobs.length} vetorizações no total</p>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-3">
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 text-zinc-200 text-sm rounded-lg px-3 py-2"
        >
          <option value="all">Todos os status</option>
          {Object.entries(STATUS_LABELS).map(([v, { label }]) => (
            <option key={v} value={v}>{label}</option>
          ))}
        </select>

        <select
          value={filterUseCase}
          onChange={(e) => setFilterUseCase(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 text-zinc-200 text-sm rounded-lg px-3 py-2"
        >
          <option value="all">Todos os usos</option>
          {Object.entries(USE_CASE_LABELS).map(([v, label]) => (
            <option key={v} value={v}>{label}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-zinc-400">Nenhum resultado encontrado.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-zinc-800 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-zinc-900 text-zinc-400 text-xs">
              <tr>
                <th className="px-4 py-3 text-left">Imagem</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left hidden md:table-cell">Uso</th>
                <th className="px-4 py-3 text-left hidden md:table-cell">Qualidade</th>
                <th className="px-4 py-3 text-left hidden md:table-cell">Data</th>
                <th className="px-4 py-3 text-left">Arquivo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {filtered.map((job) => {
                const daysLeft = getDaysLeft(job.createdAt)
                const statusConfig = STATUS_LABELS[job.status]
                return (
                  <tr key={job.id} className="hover:bg-zinc-900/50 transition-colors">
                    <td className="px-4 py-3">
                      <img src={job.inputUrl} alt="" className="w-10 h-10 object-contain rounded border border-zinc-800" />
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={statusConfig.variant} className="text-xs">{statusConfig.label}</Badge>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-zinc-300">{USE_CASE_LABELS[job.useCase]}</td>
                    <td className="px-4 py-3 hidden md:table-cell text-zinc-400">{QUALITY_LABELS[job.quality]}</td>
                    <td className="px-4 py-3 hidden md:table-cell text-zinc-500">
                      <div>{new Date(job.createdAt).toLocaleDateString("pt-BR")}</div>
                      {job.status === "DONE" && (
                        <div className={cn("text-xs", daysLeft < 7 ? "text-amber-400" : "text-zinc-600")}>
                          expira em {daysLeft}d
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {job.status === "DONE" && job.outputSvgUrl ? (
                        <Button size="sm" variant="outline" asChild>
                          <a href={job.outputSvgUrl} download target="_blank" rel="noopener noreferrer">
                            <Download className="w-3 h-3" />
                          </a>
                        </Button>
                      ) : job.status === "FAILED" ? (
                        <span className="text-red-400 text-xs">Erro</span>
                      ) : (
                        <span className="text-zinc-600 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
