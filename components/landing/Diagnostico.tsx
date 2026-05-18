"use client"

import { useState } from "react"
import { Uploader } from "@/components/vetorizador/Uploader"
import { DiagnosticoResult } from "@/components/vetorizador/DiagnosticoResult"
import { toast } from "sonner"
import type { UseCase, DiagnosticoResult as Diag, Job } from "@/types"

const CHECKS = [
  {
    text: (
      <>
        <strong style={{ color: "var(--text)", fontWeight: 600 }}>Tipo de arte detectado</strong> —
        logo, ilustração, estampa, lettering.
      </>
    ),
  },
  {
    text: (
      <>
        <strong style={{ color: "var(--text)", fontWeight: 600 }}>
          Número de cores e presença de texto
        </strong>{" "}
        — base para a calibração.
      </>
    ),
  },
  {
    text: (
      <>
        <strong style={{ color: "var(--text)", fontWeight: 600 }}>
          Compatibilidade com o destino
        </strong>{" "}
        — camiseta, corte, sublimação, etc.
      </>
    ),
  },
  {
    text: (
      <>
        <strong style={{ color: "var(--text)", fontWeight: 600 }}>Avisos de qualidade</strong> —
        sombras, fundo, ruído, texto fino.
      </>
    ),
  },
  {
    text: (
      <>
        <strong style={{ color: "var(--text)", fontWeight: 600 }}>
          Nível recomendado de processamento
        </strong>{" "}
        — Padrão ou Superior.
      </>
    ),
  },
]

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      style={{ color: "var(--amber)", flexShrink: 0, marginTop: "3px" }}
    >
      <path
        d="m5 12 5 5L20 7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LandingDiagnostico() {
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
    <section id="diag" style={{ padding: "120px 0" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        <div
          className="rounded-[24px] p-16 relative overflow-hidden"
          style={{
            border: "1px solid var(--amber)",
            background:
              "radial-gradient(circle at 90% 10%,rgba(245,158,11,.12),transparent 50%), linear-gradient(180deg,#121110,#0D0C0B)",
          }}
        >
          {/* Inner grid pattern */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(to right,rgba(245,158,11,.04) 1px,transparent 1px),linear-gradient(to bottom,rgba(245,158,11,.04) 1px,transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage: "radial-gradient(circle at 100% 0,#000,transparent 70%)",
              WebkitMaskImage: "radial-gradient(circle at 100% 0,#000,transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-start relative"
            style={{ zIndex: 2 }}
          >
            {/* Left */}
            <div>
              <span
                style={{
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: "12px",
                  letterSpacing: ".22em",
                  textTransform: "uppercase",
                  color: "var(--amber)",
                }}
              >
                // Diagnóstico gratuito
              </span>

              <h2
                className="mt-4 mb-3.5"
                style={{
                  fontFamily: "var(--font-syne)",
                  fontWeight: 700,
                  fontSize: "clamp(34px,4.4vw,56px)",
                  lineHeight: 1.04,
                  letterSpacing: "-.02em",
                }}
              >
                Você vê tudo
                <br />
                antes de pagar.
              </h2>

              <p style={{ color: "var(--text-2)", fontSize: "17px", maxWidth: "60ch" }}>
                A IA analisa sua arte, mostra o que está bom, o que pode dar problema e qual o nível
                de processamento ideal para o uso que você escolheu. Sem cadastro. Sem cartão. Sem
                cobrança.
              </p>

              <ul className="mt-7 flex flex-col gap-3 list-none">
                {CHECKS.map((c, i) => (
                  <li key={i} className="flex gap-3.5 items-start" style={{ color: "var(--text-2)", fontSize: "15px" }}>
                    <CheckIcon />
                    <span>{c.text}</span>
                  </li>
                ))}
              </ul>

              <p
                className="mt-7"
                style={{
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: "11px",
                  color: "var(--text-3)",
                  letterSpacing: ".08em",
                }}
              >
                Sem cadastro · análise ilimitada
              </p>
            </div>

            {/* Right — real tool */}
            <div>
              {!diagnostico ? (
                <Uploader onDiagnostico={handleDiagnostico} loading={loading} />
              ) : (
                <>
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
                    className="mt-5 text-sm transition-colors"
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
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
