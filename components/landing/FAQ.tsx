"use client"

import { useState } from "react"

const FAQS = [
  {
    q: "Preciso saber design para usar?",
    a: "Não. Você sobe a imagem, escolhe o destino (camiseta, adesivo, corte…) e a ferramenta faz o resto. O diagnóstico explica tudo em linguagem simples — sem termo técnico de design.",
  },
  {
    q: "Funciona para qualquer tipo de imagem?",
    a: "Funciona para a maioria das artes geradas por IA — logos, ilustrações, estampas, lettering. O diagnóstico gratuito mostra se a sua imagem específica é compatível com o uso desejado antes de qualquer cobrança.",
  },
  {
    q: "E se eu não gostar do resultado?",
    a: "Garantia de 7 dias, devolução total sem pergunta. Se não ficou bom, você não paga. Antes disso, o diagnóstico já te mostra o resultado provável — você decide informado.",
  },
  {
    q: "Como recebo o arquivo?",
    a: "Download imediato após o processamento: SVG + PNG transparente. O histórico fica disponível por 90 dias para assinantes e 30 dias para avulsos.",
  },
  {
    q: "Quanto tempo leva?",
    a: "Upload em 10 segundos. Processamento entre 30 e 90 segundos dependendo da complexidade. Você não precisa ficar olhando a tela — avisamos por e-mail quando estiver pronto.",
  },
  {
    q: "Tem suporte? Responde rápido?",
    a: "Sim. Suporte por chat e e-mail. Problemas com arquivo processado têm prioridade — respondemos em até 24h úteis (4h úteis no plano Studio).",
  },
  {
    q: "Quais formas de pagamento?",
    a: "Cartão de crédito, Pix e boleto para avulso. Para assinaturas, cartão ou Pix recorrente.",
  },
  {
    q: "Posso testar antes de pagar?",
    a: "Sim. O diagnóstico completo é gratuito e ilimitado, sem cadastro. Para baixar, você usa o crédito grátis que vem no cadastro — sem precisar colocar cartão.",
  },
]

export function LandingFAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" style={{ padding: "120px 0" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        <div className="text-center mb-10">
          <span
            style={{
              fontFamily: "var(--font-jetbrains-mono)",
              fontSize: "12px",
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: "var(--text-3)",
            }}
          >
            // 10 — Dúvidas frequentes
          </span>
          <h2
            className="mt-4"
            style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 700,
              fontSize: "clamp(34px,4.4vw,56px)",
              lineHeight: 1.04,
              letterSpacing: "-.02em",
            }}
          >
            Tira aí.
          </h2>
        </div>

        <div className="max-w-[820px] mx-auto">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              style={{
                borderTop: "1px solid var(--line)",
                ...(i === FAQS.length - 1 ? { borderBottom: "1px solid var(--line)" } : {}),
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between text-left transition-colors"
                style={{ padding: "26px 4px" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontWeight: 600,
                    fontSize: "19px",
                    letterSpacing: "-.01em",
                    color: "var(--text)",
                  }}
                >
                  {faq.q}
                </span>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  style={{
                    flexShrink: 0,
                    color: "var(--amber)",
                    transform: open === i ? "rotate(45deg)" : "none",
                    transition: "transform .3s",
                  }}
                >
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {open === i && (
                <div
                  style={{
                    padding: "0 4px 28px",
                    color: "var(--text-2)",
                    fontSize: "15.5px",
                    maxWidth: "70ch",
                    textWrap: "pretty",
                  }}
                >
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
