"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { CREDIT_PACKS, PLANS, formatBRL } from "@/lib/credits"

const PLAN_FEATURES: Record<string, string[]> = {
  ESSENCIAL: [
    "Histórico por 90 dias",
    "Presets por finalidade",
    "SVG + PNG transparente",
    "Cancele quando quiser",
  ],
  PRO: [
    "Tudo do Essencial",
    "Prioridade no processamento",
    "Auditoria de qualidade por IA",
    "Suporte com prioridade",
  ],
  STUDIO: [
    "Tudo do Pro",
    "Múltiplos perfis de equipe",
    "Exportação em lote",
    "SLA de resposta 4h úteis",
  ],
}

const PLAN_LABELS: Record<string, string> = {
  ESSENCIAL: "Essencial",
  PRO: "Pro",
  STUDIO: "Studio",
}

export function LandingPricing() {
  const [tab, setTab] = useState<"avulso" | "assinatura">("avulso")

  return (
    <section id="precos" style={{ padding: "56px 0 120px" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        <div className="text-center mb-10">
          <h2
            style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 700,
              fontSize: "clamp(34px,4.4vw,56px)",
              lineHeight: 1.04,
              letterSpacing: "-.02em",
              margin: "18px auto 14px",
            }}
          >
            Diagnóstico grátis.
            <br />
            Você decide quando paga.
          </h2>
          <p style={{ color: "var(--text-2)", maxWidth: "60ch", margin: "0 auto", fontSize: "18px" }}>
            Avulso para uso pontual. Assinatura para quem trabalha com personalizado todo dia.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div
            className="inline-flex gap-1 rounded-full p-1"
            style={{ border: "1px solid var(--line)", background: "var(--bg-2)" }}
          >
            {(["avulso", "assinatura"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="rounded-full font-semibold text-sm transition-all capitalize"
                style={{
                  padding: "11px 26px",
                  fontFamily: "var(--font-manrope)",
                  background: tab === t ? "var(--text)" : "transparent",
                  color: tab === t ? "#0A0A0A" : "var(--text-2)",
                }}
              >
                {t === "avulso" ? "Avulso" : "Assinatura"}
              </button>
            ))}
          </div>
        </div>

        {/* Avulso table */}
        {tab === "avulso" && (
          <div
            className="rounded-[18px] overflow-hidden"
            style={{ border: "1px solid var(--line)", background: "var(--bg-2)" }}
          >
            {/* Free rows */}
            <div
              className="grid items-center gap-6 px-7 py-[22px]"
              style={{
                gridTemplateColumns: "1fr auto auto",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontWeight: 600,
                    fontSize: "17px",
                  }}
                >
                  Diagnóstico gratuito
                </span>
                <span
                  className="block mt-0.5"
                  style={{ fontSize: "13px", color: "var(--text-3)" }}
                >
                  Ilimitado · sem cartão · sem cadastro
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: "12px",
                  color: "var(--text-3)",
                  letterSpacing: ".08em",
                }}
              >
                SEMPRE
              </span>
              <span
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "var(--amber)",
                  minWidth: "100px",
                  textAlign: "right",
                }}
              >
                Grátis
              </span>
            </div>

            <div
              className="grid items-center gap-6 px-7 py-[22px]"
              style={{
                gridTemplateColumns: "1fr auto auto",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontWeight: 600,
                    fontSize: "17px",
                  }}
                >
                  1 crédito de boas-vindas
                </span>
                <span
                  className="block mt-0.5"
                  style={{ fontSize: "13px", color: "var(--text-3)" }}
                >
                  Vem ativado no cadastro
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: "12px",
                  color: "var(--text-3)",
                  letterSpacing: ".08em",
                }}
              >
                ON SIGNUP
              </span>
              <span
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "var(--amber)",
                  minWidth: "100px",
                  textAlign: "right",
                }}
              >
                Grátis
              </span>
            </div>

            {/* Pack rows */}
            {CREDIT_PACKS.map((pack, i) => {
              const isHot = i === 1
              return (
                <div
                  key={pack.id}
                  className="grid items-center gap-6 px-7 py-[22px]"
                  style={{
                    gridTemplateColumns: "1fr auto auto",
                    borderBottom:
                      i < CREDIT_PACKS.length - 1 ? "1px solid var(--line)" : "none",
                    background: isHot
                      ? "linear-gradient(90deg,var(--amber-soft),transparent)"
                      : undefined,
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-syne)",
                        fontWeight: 600,
                        fontSize: "17px",
                      }}
                    >
                      {pack.credits} créditos
                      {isHot && (
                        <span
                          className="ml-2.5 align-middle"
                          style={{
                            fontFamily: "var(--font-jetbrains-mono)",
                            fontSize: "10px",
                            letterSpacing: ".18em",
                            color: "var(--amber)",
                            background: "var(--amber-soft)",
                            border: "1px solid var(--amber)",
                            padding: "3px 8px",
                            borderRadius: "99px",
                            textTransform: "uppercase",
                          }}
                        >
                          Mais pedido
                        </span>
                      )}
                    </span>
                    <span
                      className="block mt-0.5"
                      style={{ fontSize: "13px", color: "var(--text-3)" }}
                    >
                      {formatBRL(Math.round(pack.priceBRL / pack.credits))}/crédito
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains-mono)",
                      fontSize: "12px",
                      color: "var(--text-3)",
                      letterSpacing: ".08em",
                    }}
                  >
                    {formatBRL(Math.round(pack.priceBRL / pack.credits))}/un
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-syne)",
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "var(--text)",
                      minWidth: "100px",
                      textAlign: "right",
                    }}
                  >
                    {formatBRL(pack.priceBRL)}
                  </span>
                </div>
              )
            })}
          </div>
        )}

        {/* Assinatura plans */}
        {tab === "assinatura" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
              {(["ESSENCIAL", "PRO", "STUDIO"] as const).map((planName) => {
                const plan = PLANS[planName]
                const isPro = planName === "PRO"
                return (
                  <div
                    key={planName}
                    className="rounded-[18px] px-7 py-9 relative"
                    style={{
                      border: isPro ? "1px solid var(--amber)" : "1px solid var(--line)",
                      background: isPro
                        ? "linear-gradient(180deg,rgba(245,158,11,.06),var(--bg-2) 60%)"
                        : "var(--bg-2)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-jetbrains-mono)",
                        fontSize: "11px",
                        color: isPro ? "var(--amber)" : "var(--text-3)",
                        letterSpacing: ".18em",
                        textTransform: "uppercase",
                      }}
                    >
                      {isPro ? "Pro · Recomendado" : PLAN_LABELS[planName]}
                    </div>

                    <h3
                      className="mt-2 mb-1"
                      style={{
                        fontFamily: "var(--font-syne)",
                        fontSize: "30px",
                        fontWeight: 700,
                        letterSpacing: "-.02em",
                      }}
                    >
                      {PLAN_LABELS[planName]}
                    </h3>

                    <div
                      className="mt-3.5 mb-1"
                      style={{
                        fontFamily: "var(--font-syne)",
                        fontSize: "38px",
                        fontWeight: 700,
                        letterSpacing: "-.02em",
                      }}
                    >
                      {formatBRL(Math.round(plan.priceBRL! * 100))}
                      <sub
                        style={{
                          fontFamily: "var(--font-manrope)",
                          fontSize: "14px",
                          color: "var(--text-3)",
                          fontWeight: 500,
                          verticalAlign: "baseline",
                        }}
                      >
                        /mês
                      </sub>
                    </div>

                    <div
                      className="mb-6 pb-6"
                      style={{
                        color: "var(--text-2)",
                        fontSize: "14px",
                        borderBottom: "1px dashed var(--line-2)",
                      }}
                    >
                      {plan.monthlyCredits} créditos / mês
                    </div>

                    <ul className="flex flex-col gap-2.5 mb-7 list-none">
                      {PLAN_FEATURES[planName].map((f) => (
                        <li key={f} className="flex gap-2.5 text-sm" style={{ color: "var(--text-2)" }}>
                          <Check
                            size={16}
                            style={{ color: "var(--amber)", flexShrink: 0, marginTop: "2px" }}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="/login"
                      className="flex items-center justify-center w-full rounded-full font-semibold text-sm transition-all hover:-translate-y-px"
                      style={{
                        padding: "13px 22px",
                        background: isPro ? "var(--amber)" : "transparent",
                        color: isPro ? "#1A1306" : "var(--text)",
                        border: isPro ? "none" : "1px solid var(--line-2)",
                        fontFamily: "var(--font-manrope)",
                      }}
                    >
                      {isPro ? `Assinar Pro` : `Assinar ${PLAN_LABELS[planName]}`}
                    </a>
                  </div>
                )
              })}
            </div>

            <p
              className="text-center mt-6"
              style={{
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: "11px",
                color: "var(--text-3)",
                letterSpacing: ".1em",
              }}
            >
              CRÉDITOS NÃO ACUMULAM ENTRE MESES · CANCELE QUANDO QUISER · SEM MULTA
            </p>
          </>
        )}
      </div>
    </section>
  )
}
