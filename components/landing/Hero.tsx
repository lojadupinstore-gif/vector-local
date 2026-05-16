"use client"

import { useState } from "react"
import { Uploader } from "@/components/vetorizador/Uploader"
import { DiagnosticoResult } from "@/components/vetorizador/DiagnosticoResult"
import { toast } from "sonner"
import type { UseCase, DiagnosticoResult as Diag, Job } from "@/types"

export function LandingHero() {
  const [loading, setLoading] = useState(false)
  const [diagnostico, setDiagnostico] = useState<Diag | null>(null)
  const [job, setJob] = useState<Job | null>(null)

  async function handleDiagnostico(imageBase64: string, useCase: UseCase) {
    setLoading(true)
    try {
      const res = await fetch("/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, useCase }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setJob(data.job)
      setDiagnostico(data.diagnostico)
    } catch (err) {
      toast.error(String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative flex flex-col items-center justify-center px-4 py-24 text-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      {!diagnostico ? (
        <>
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm font-medium">
              ✨ Análise gratuita, sem cadastro
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-100 max-w-3xl leading-tight mb-6">
            Sua arte de IA está pronta.{" "}
            <span className="text-amber-400">Seu arquivo, não.</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 max-w-xl mb-12">
            Envie o PNG, escolha o destino, receba SVG profissional em 60s.
          </p>

          <div className="w-full max-w-2xl">
            <Uploader onDiagnostico={handleDiagnostico} loading={loading} />
          </div>

          <p className="mt-8 text-zinc-600 text-sm">
            🔥 <span className="text-zinc-400">+2.847</span> arquivos vetorizados essa semana
          </p>
        </>
      ) : (
        <div className="w-full max-w-3xl">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-zinc-100">Diagnóstico completo</h2>
            <p className="text-zinc-400 mt-1">Sua imagem foi analisada. Confira os resultados antes de vetorizar.</p>
          </div>
          <DiagnosticoResult
            job={job!}
            diagnostico={diagnostico}
            userCredits={0}
            onConfirm={() => {
              toast.info("Faça login para vetorizar e baixar o arquivo.")
              window.location.href = "/login"
            }}
            onBuyCredits={() => {
              window.location.href = "/login"
            }}
          />
          <button
            onClick={() => { setDiagnostico(null); setJob(null) }}
            className="mt-6 text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
          >
            ← Enviar outra imagem
          </button>
        </div>
      )}
    </section>
  )
}
