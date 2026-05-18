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
  return (
    <section style={{ padding: "120px 0" }}>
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
            className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-center relative"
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
                // 06 — Diagnóstico gratuito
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

              <div className="mt-9">
                <a
                  href="#hero"
                  className="inline-flex items-center gap-2.5 rounded-full font-semibold text-[15px] transition-all hover:-translate-y-px"
                  style={{
                    padding: "18px 30px",
                    background: "var(--amber)",
                    color: "#1A1306",
                  }}
                >
                  Analisar minha arte agora
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <p
                  className="mt-3.5"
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
            </div>

            {/* Right: mock terminal card */}
            <div
              aria-hidden
              className="rounded-[14px] p-5.5"
              style={{
                border: "1px solid var(--line-2)",
                background: "rgba(0,0,0,.4)",
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: "13px",
                padding: "22px",
              }}
            >
              <div
                className="flex justify-between mb-3.5 pb-3"
                style={{
                  fontSize: "10px",
                  letterSpacing: ".2em",
                  color: "var(--text-3)",
                  textTransform: "uppercase",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <span>VECTORFY / DIAGNOSE</span>
                <span style={{ color: "var(--amber)" }}>● OK</span>
              </div>

              {[
                ["Arquivo", "arte-camiseta.png"],
                ["Dimensão", "2400 × 2400px"],
                ["Tipo detectado", "Ilustração"],
                ["Cores únicas", "14"],
                ["Fundo", "Transparente"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between py-1.5"
                  style={{ color: "var(--text-2)" }}
                >
                  <span>{k}</span>
                  <span style={{ color: "var(--text)" }}>{v}</span>
                </div>
              ))}

              <div className="flex justify-between py-1.5" style={{ color: "var(--text-2)" }}>
                <span>Aviso</span>
                <span style={{ color: "var(--amber)" }}>texto fino em 8pt</span>
              </div>

              <div className="flex justify-between py-1.5" style={{ color: "var(--text-2)" }}>
                <span>Destino</span>
                <span style={{ color: "var(--text)" }}>Camiseta (DTF)</span>
              </div>

              <div
                className="flex justify-between py-3.5 mt-3"
                style={{
                  borderTop: "1px solid var(--line)",
                  color: "var(--text-2)",
                }}
              >
                <span>Compatibilidade</span>
                <span style={{ color: "var(--amber)" }}>86 / 100</span>
              </div>

              <div
                className="h-1.5 rounded-full overflow-hidden"
                style={{ background: "#1A1A1D" }}
              >
                <div
                  style={{
                    height: "100%",
                    width: "86%",
                    background: "linear-gradient(90deg,var(--amber),var(--amber-2))",
                    borderRadius: "99px",
                  }}
                />
              </div>

              <div
                className="mt-3.5 uppercase"
                style={{
                  fontSize: "11px",
                  letterSpacing: ".15em",
                  color: "var(--text-3)",
                }}
              >
                Recomendado: Crédito Superior
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
