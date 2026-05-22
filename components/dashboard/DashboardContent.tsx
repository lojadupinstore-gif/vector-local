"use client"

import { useState } from "react"
import React from "react"
import { Plus, Download, Loader2, CheckCircle, XCircle, Clock, Zap, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Uploader } from "@/components/vetorizador/Uploader"
import { DiagnosticoResult } from "@/components/vetorizador/DiagnosticoResult"
import { toast } from "sonner"
import type { User, Job, UseCase, Quality, DiagnosticoResult as Diag } from "@/types"
import { cn } from "@/lib/utils"
import Link from "next/link"

const STATUS_CONFIG: Record<string, { label: string; color: "secondary" | "warning" | "success" | "destructive"; icon: React.ElementType }> = {
  PENDING: { label: "Pendente", color: "secondary", icon: Clock },
  DIAGNOSING: { label: "Analisando", color: "warning", icon: Loader2 },
  DIAGNOSED: { label: "Aguardando", color: "warning", icon: Clock },
  PROCESSING: { label: "Processando", color: "warning", icon: Loader2 },
  DONE: { label: "Pronto", color: "success", icon: CheckCircle },
  FAILED: { label: "Falhou", color: "destructive", icon: XCircle },
}

const USE_CASE_LABELS: Record<string, string> = {
  LOGO: "Logo", CAMISETA: "Camiseta", ADESIVO: "Adesivo",
  CORTE: "Corte", SUBLIMACAO: "Sublimação", PREMIUM: "Premium",
}

interface DashboardContentProps {
  user: User
  jobs: Job[]
}

export function DashboardContent({ user, jobs: initialJobs }: DashboardContentProps) {
  const [showUploader, setShowUploader] = useState(false)
  const [loading, setLoading] = useState(false)
  const [diagnostico, setDiagnostico] = useState<Diag | null>(null)
  const [currentJob, setCurrentJob] = useState<Job | null>(null)
  const [jobs, setJobs] = useState(initialJobs)

  async function handleDiagnostico(imageBase64: string, useCase: UseCase) {
    setLoading(true)
    try {
      const res = await fetch("/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, useCase, userId: user.id }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setCurrentJob(data.job)
      setDiagnostico(data.diagnostico)
    } catch (err) {
      toast.error(String(err))
    } finally {
      setLoading(false)
    }
  }

  async function handleReprocessar(jobId: string) {
    setLoading(true)
    try {
      const res = await fetch("/api/vetorizar/reprocessar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      toast.success("Reprocessamento concluído!")
      setJobs(jobs.map((j) => (j.id === jobId ? data.job : j)))
    } catch (err) {
      toast.error(String(err))
    } finally {
      setLoading(false)
    }
  }

  async function handleVetorizar(quality: Quality) {
    if (!currentJob) return
    setLoading(true)
    try {
      const res = await fetch("/api/vetorizar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: currentJob.id, quality }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      toast.success("Vetorização concluída! Arquivo pronto para download.")
      setJobs([data.job, ...jobs])
      setDiagnostico(null)
      setCurrentJob(null)
      setShowUploader(false)
    } catch (err) {
      toast.error(String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Dashboard</h1>
          <p className="text-zinc-400 text-sm mt-1">Bem-vindo, {user.name?.split(" ")[0] ?? "usuário"}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-zinc-200 font-semibold">{user.credits}</span>
            <span className="text-zinc-500 text-sm">créditos</span>
          </div>
          <Button onClick={() => { setShowUploader(true); setDiagnostico(null) }}>
            <Plus className="w-4 h-4" />
            Nova vetorização
          </Button>
        </div>
      </div>

      {/* Uploader / Diagnóstico */}
      {showUploader && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {diagnostico ? "Resultado do diagnóstico" : "Enviar nova imagem"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {diagnostico && currentJob ? (
              <DiagnosticoResult
                job={currentJob}
                diagnostico={diagnostico}
                userCredits={user.credits}
                onConfirm={handleVetorizar}
                onBuyCredits={() => window.location.href = "/creditos"}
                loading={loading}
              />
            ) : (
              <Uploader onDiagnostico={handleDiagnostico} loading={loading} />
            )}
          </CardContent>
        </Card>
      )}

      {/* Jobs recentes */}
      <div>
        <h2 className="text-lg font-semibold text-zinc-100 mb-4">Vetorizações recentes</h2>

        {jobs.length === 0 ? (
          <div className="text-center py-16 space-y-4">
            <div className="text-5xl">🎨</div>
            <p className="text-zinc-400">Nenhuma vetorização ainda.</p>
            <Button onClick={() => setShowUploader(true)}>
              <Plus className="w-4 h-4" />
              Criar primeira vetorização
            </Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {jobs.map((job) => {
              const status = STATUS_CONFIG[job.status]
              const StatusIcon = status.icon
              return (
                <Card key={job.id} className="border-zinc-800 hover:border-zinc-700 transition-colors">
                  <CardContent className="p-4 space-y-3">
                    <div className="aspect-square rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800">
                      <img src={job.inputUrl} alt="Arte" className="w-full h-full object-contain" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant={status.color as "secondary" | "warning" | "success" | "destructive"} className="text-xs gap-1">
                        <StatusIcon className={cn("w-3 h-3", job.status === "PROCESSING" && "animate-spin")} />
                        {status.label}
                      </Badge>
                      <span className="text-zinc-500 text-xs">{USE_CASE_LABELS[job.useCase]}</span>
                    </div>
                    <p className="text-zinc-500 text-xs">
                      {new Date(job.createdAt).toLocaleDateString("pt-BR")}
                    </p>
                    {job.status === "DONE" && job.outputSvgUrl && (
                      <Button size="sm" className="w-full" asChild>
                        <a href={job.outputSvgUrl} download target="_blank" rel="noopener noreferrer">
                          <Download className="w-3 h-3" />
                          Baixar SVG
                        </a>
                      </Button>
                    )}
                    {job.quality === "SUPERIOR" && job.valFidelity != null && (
                      <div className="mt-1 p-3 rounded-lg border border-zinc-700 bg-zinc-900/50">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-zinc-300">Auditoria de qualidade</span>
                          <span className={`text-xs font-semibold ${
                            job.valFidelity >= 80 ? "text-green-400" :
                            job.valFidelity >= 60 ? "text-amber-400" :
                            "text-red-400"
                          }`}>
                            {job.valFidelity}/100
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {job.valPrintReady && (
                            <span className="px-1.5 py-0.5 bg-green-900/50 text-green-400 text-[10px] rounded border border-green-800">
                              ✓ Impressão
                            </span>
                          )}
                          {job.valCutReady && (
                            <span className="px-1.5 py-0.5 bg-green-900/50 text-green-400 text-[10px] rounded border border-green-800">
                              ✓ Corte
                            </span>
                          )}
                        </div>
                        {job.valIssues && (job.valIssues as string[]).length > 0 && (
                          <>
                            <ul className="text-[10px] text-zinc-500 list-disc list-inside mb-2">
                              {(job.valIssues as string[]).map((issue, i) => (
                                <li key={i}>{issue}</li>
                              ))}
                            </ul>
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-full text-xs"
                              disabled={loading}
                              onClick={() => handleReprocessar(job.id)}
                            >
                              <RefreshCw className="w-3 h-3" />
                              Reprocessar (+1 crédito)
                            </Button>
                          </>
                        )}
                      </div>
                    )}
                    {job.status === "FAILED" && (
                      <p className="text-red-400 text-xs">{job.errorMessage ?? "Erro desconhecido"}</p>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
