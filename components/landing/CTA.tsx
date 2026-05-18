export function LandingCTA() {
  return (
    <section
      id="cta"
      className="text-center relative overflow-hidden"
      style={{
        padding: "140px 0 120px",
        borderTop: "1px solid var(--line)",
        background:
          "radial-gradient(ellipse 50% 60% at 50% 0%,rgba(245,158,11,.1),transparent 70%)",
      }}
    >
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        <span
          style={{
            fontFamily: "var(--font-jetbrains-mono)",
            fontSize: "12px",
            letterSpacing: ".22em",
            textTransform: "uppercase",
            color: "var(--text-3)",
          }}
        >
          // 11 — Bora?
        </span>

        <h2
          className="mt-4 mb-5"
          style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 700,
            fontSize: "clamp(40px,6vw,84px)",
            lineHeight: 1.02,
            letterSpacing: "-.025em",
            maxWidth: "18ch",
            margin: "16px auto 22px",
            textWrap: "balance",
          }}
        >
          Você já tem a arte.
          <br />
          Agora precisa do{" "}
          <span style={{ fontStyle: "italic", color: "var(--amber)" }}>arquivo</span>.
        </h2>

        <p
          style={{
            color: "var(--text-2)",
            fontSize: "18px",
            maxWidth: "55ch",
            margin: "0 auto 36px",
          }}
        >
          Diagnóstico gratuito. Primeiro vetor por conta da casa. Sem cartão na hora.
          <br />
          Se o resultado for ruim, você não pagou nada para descobrir.
        </p>

        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 rounded-full font-semibold transition-all hover:-translate-y-px"
          style={{
            fontSize: "17px",
            padding: "22px 36px",
            background: "var(--amber)",
            color: "#1A1306",
            fontFamily: "var(--font-manrope)",
          }}
        >
          Analisar minha arte gratuitamente
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
          className="mt-[18px]"
          style={{
            fontFamily: "var(--font-jetbrains-mono)",
            fontSize: "12px",
            color: "var(--text-3)",
            letterSpacing: ".04em",
          }}
        >
          Sem compromisso · Resultado em{" "}
          <span style={{ color: "var(--amber)" }}>60s</span>
        </p>
      </div>
    </section>
  )
}
