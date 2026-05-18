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
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center overflow-hidden isolation-isolate"
      style={{ minHeight: "100vh", padding: "140px 0 80px" }}
    >
      {/* Grid background */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          backgroundImage:
            "linear-gradient(to right,rgba(90,90,100,.1) 1px,transparent 1px),linear-gradient(to bottom,rgba(90,90,100,.1) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to bottom,transparent 0%,#000 18%,#000 68%,transparent 96%)",
          WebkitMaskImage:
            "linear-gradient(to bottom,transparent 0%,#000 18%,#000 68%,transparent 96%)",
        }}
      />

      {/* Stars */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          backgroundImage: `
            radial-gradient(1px 1px at 20% 30%,rgba(255,255,255,.35),transparent 50%),
            radial-gradient(1px 1px at 75% 18%,rgba(255,255,255,.4),transparent 50%),
            radial-gradient(1.5px 1.5px at 45% 60%,rgba(245,158,11,.5),transparent 50%),
            radial-gradient(1px 1px at 88% 70%,rgba(255,255,255,.3),transparent 50%),
            radial-gradient(1px 1px at 12% 80%,rgba(255,255,255,.25),transparent 50%),
            radial-gradient(1px 1px at 60% 85%,rgba(255,255,255,.3),transparent 50%),
            radial-gradient(1px 1px at 30% 12%,rgba(255,255,255,.3),transparent 50%),
            radial-gradient(1.2px 1.2px at 92% 40%,rgba(245,158,11,.45),transparent 50%),
            radial-gradient(1px 1px at 8% 50%,rgba(255,255,255,.25),transparent 50%)
          `,
        }}
      />

      {/* Amber glow + vignette */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background: `
            radial-gradient(ellipse 60% 50% at 50% 40%,rgba(245,158,11,.08),transparent 70%),
            radial-gradient(ellipse 100% 80% at 50% 100%,rgba(0,0,0,.9),transparent 60%)
          `,
        }}
      />

      {/* Content */}
      <div
        className="relative flex flex-col items-center text-center w-full"
        style={{ zIndex: 2, maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}
      >
        {!diagnostico ? (
          <>
            {/* Eyebrow */}
            <span
              className="inline-flex items-center gap-2.5 mt-20"
              style={{
                padding: "7px 14px",
                border: "1px solid var(--line-2)",
                borderRadius: "999px",
                background: "rgba(255,255,255,.02)",
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: "11px",
                letterSpacing: ".22em",
                textTransform: "uppercase",
                color: "var(--text-2)",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "99px",
                  background: "var(--amber)",
                  boxShadow: "0 0 12px var(--amber)",
                  flexShrink: 0,
                }}
              />
              Escala suas vendas de personalizados
            </span>

            {/* H1 */}
            <h1
              className="mt-6 mb-6"
              style={{
                fontFamily: "var(--font-syne)",
                fontWeight: 700,
                letterSpacing: "-.025em",
                lineHeight: 1.02,
                fontSize: "clamp(40px,6.2vw,84px)",
                maxWidth: "18ch",
                textWrap: "balance",
              }}
            >
              Sua arte de IA
              <br />
              ficou{" "}
              <span
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1.5px #F59E0B",
                  fontStyle: "italic",
                  display: "inline-block",
                }}
              >
                linda
              </span>
              .<br />
              O arquivo que a gráfica recusou, não.
            </h1>

            {/* Sub */}
            <p
              className="mb-10"
              style={{
                color: "var(--text-2)",
                fontSize: "clamp(15px,1.4vw,18px)",
                maxWidth: "62ch",
                textWrap: "pretty",
              }}
            >
              Envie o PNG, diga para que vai usar e receba o{" "}
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>SVG pronto</strong> para
              gráfica, plotter, Cricut ou sublimação.
              <br />
              Diagnóstico gratuito — sem cartão, sem cadastro.
            </p>

            {/* Uploader */}
            <div className="w-full max-w-2xl">
              <Uploader onDiagnostico={handleDiagnostico} loading={loading} />
            </div>

            {/* Micro */}
            <p
              className="mt-6"
              style={{
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: "12px",
                color: "var(--text-3)",
                letterSpacing: ".04em",
              }}
            >
              Sem cadastro · Sem cartão · Resultado em{" "}
              <span style={{ color: "var(--amber)" }}>60s</span>
            </p>
          </>
        ) : (
          <div className="w-full max-w-3xl">
            <div className="mb-6">
              <h2
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "var(--text)",
                }}
              >
                Diagnóstico completo
              </h2>
              <p className="mt-1" style={{ color: "var(--text-2)" }}>
                Sua imagem foi analisada. Confira os resultados antes de vetorizar.
              </p>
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
              onClick={() => {
                setDiagnostico(null)
                setJob(null)
              }}
              className="mt-6 text-sm transition-colors"
              style={{ color: "var(--text-3)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--text-2)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--text-3)")
              }
            >
              ← Enviar outra imagem
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
