const PROBLEMS = [
  {
    num: "01 · RESOLUÇÃO",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" style={{ width: "34px", height: "34px", color: "var(--amber)" }}>
        <rect x="3" y="3" width="26" height="26" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M9 9h4v4H9z M19 9h4v4h-4z M9 19h4v4H9z M19 19h4v4h-4z" fill="currentColor" />
      </svg>
    ),
    title: "Resolução fixa.",
    body: "PNG tem um número finito de pixels. Amplia para imprimir grande e a imagem se quebra em quadrados. Não tem volta.",
  },
  {
    num: "02 · COR",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" style={{ width: "34px", height: "34px", color: "var(--amber)" }}>
        <circle cx="11" cy="13" r="7" stroke="currentColor" strokeWidth="2" />
        <circle cx="21" cy="13" r="7" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="22" r="7" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    title: "Cores não calibradas.",
    body: "RGB é tela. CMYK e Pantone são gráfica. Têxtil, sublimação e corte têm perfis diferentes — sem calibração, sai errado.",
  },
  {
    num: "03 · FORMATO",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" style={{ width: "34px", height: "34px", color: "var(--amber)" }}>
        <path
          d="M6 8h14l6 6v10a2 2 0 0 1-2 2H6V8z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M20 8v6h6 M11 20l4-4 4 4 4-4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Formato incompatível.",
    body: "Plotter e Cricut precisam ler caminhos, não pixels. PNG não tem caminhos. A máquina simplesmente não reconhece.",
  },
]

export function LandingProblem() {
  return (
    <section style={{ padding: "40px 0 120px" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        <div className="text-center mb-14">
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
            Por que seu PNG
            <br />
            não serve para impressão.
          </h2>
          <p style={{ color: "var(--text-2)", maxWidth: "60ch", margin: "0 auto", fontSize: "18px" }}>
            Não é a sua arte. É o formato que ela está salva.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
          {PROBLEMS.map((p) => (
            <div
              key={p.num}
              className="rounded-[18px] p-8 relative overflow-hidden transition-transform hover:-translate-y-[3px]"
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--line)",
              }}
            >
              <div
                className="mb-6"
                style={{
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: "11px",
                  letterSpacing: ".2em",
                  color: "var(--text-3)",
                }}
              >
                {p.num}
              </div>
              <div className="mb-[22px]">{p.icon}</div>
              <h3
                className="mb-2.5"
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "22px",
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: "-.01em",
                }}
              >
                {p.title}
              </h3>
              <p style={{ color: "var(--text-2)", fontSize: "15px" }}>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
