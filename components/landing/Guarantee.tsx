export function LandingGuarantee() {
  return (
    <section id="garantia" style={{ padding: "0 0 120px" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        <div
          className="max-w-[780px] mx-auto text-center rounded-[24px] relative"
          style={{
            border: "1px solid var(--line)",
            background: "var(--bg-2)",
            padding: "60px 48px",
          }}
        >
          {/* Shield icon */}
          <div
            className="mx-auto mb-6 flex items-center justify-center rounded-[18px]"
            style={{
              width: "64px",
              height: "64px",
              background: "var(--amber-soft)",
              border: "1px solid var(--amber)",
              color: "var(--amber)",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5l-8-3z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="m8.5 12 2.5 2.5L16 9.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <span
            style={{
              fontFamily: "var(--font-jetbrains-mono)",
              fontSize: "12px",
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: "var(--text-3)",
            }}
          >
            // 09 — Garantia
          </span>

          <h2
            className="mt-4 mb-4"
            style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 700,
              fontSize: "clamp(28px,3.5vw,40px)",
              lineHeight: 1.04,
              letterSpacing: "-.02em",
              maxWidth: "22ch",
              margin: "16px auto",
            }}
          >
            Se não ficar bom,
            <br />
            devolvo o dinheiro.
          </h2>

          <p
            style={{
              color: "var(--text-2)",
              fontSize: "17px",
              maxWidth: "55ch",
              margin: "0 auto",
              textWrap: "pretty",
            }}
          >
            Baixou o arquivo e não ficou satisfeito? Em até 7 dias devolvo 100% do valor pago.
            Sem formulário burocrático. Sem pergunta. Sem discussão. Mando o dinheiro de volta e
            pronto.
          </p>

          <div
            className="inline-block mt-7"
            style={{
              fontFamily: "var(--font-jetbrains-mono)",
              fontSize: "11px",
              letterSpacing: ".18em",
              textTransform: "uppercase",
              color: "var(--amber)",
              border: "1px dashed var(--amber)",
              padding: "9px 14px",
              borderRadius: "99px",
            }}
          >
            ● Garantia 7 dias — Devolução total
          </div>
        </div>
      </div>
    </section>
  )
}
