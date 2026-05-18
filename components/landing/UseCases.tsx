"use client"

const USE_CASES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: "30px", height: "30px", color: "var(--amber)" }}>
        <path
          d="M7 4 4 7v13h16V7l-3-3-2 2h-6L7 4z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Camiseta",
    body: "Cores calibradas para impressão têxtil — DTF e silk.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: "30px", height: "30px", color: "var(--amber)" }}>
        <path
          d="m4 12 8-8 8 8-8 8-8-8z M8 12l4-4 4 4-4 4-4-4z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Logo",
    body: "Bordas limpas. Escalável de favicon a outdoor sem perder traço.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: "30px", height: "30px", color: "var(--amber)" }}>
        <path
          d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Adesivo",
    body: "Fundo removido. Contorno fechado. Pronto para máquina de corte.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: "30px", height: "30px", color: "var(--amber)" }}>
        <circle cx="6" cy="7" r="3" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="6" cy="17" r="3" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 9l12 8M8 15l12-8" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
    title: "Corte / Plotter",
    body: "Caminhos simplificados. Cricut e Silhouette reconhecem de primeira.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: "30px", height: "30px", color: "var(--amber)" }}>
        <path
          d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6v-7z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Sublimação",
    body: "Gradiente preservado. Fidelidade máxima de cor após transferência.",
  },
]

export function LandingUseCases() {
  return (
    <section id="usos" style={{ padding: "0 0 120px" }}>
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
              maxWidth: "24ch",
            }}
          >
            Não existe
            <br />
            vetor genérico.
          </h2>
          <p style={{ color: "var(--text-2)", maxWidth: "60ch", margin: "0 auto", fontSize: "18px" }}>
            Cada destino tem um preset. Você escolhe o uso, a ferramenta entrega o arquivo certo.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
          {USE_CASES.map((uc) => (
            <div
              key={uc.title}
              className="rounded-[16px] p-7 transition-all group"
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--line)",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = "var(--amber)"
                el.style.background =
                  "linear-gradient(180deg,var(--amber-soft),transparent 80%)"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = "var(--line)"
                el.style.background = "var(--bg-2)"
              }}
            >
              <div className="mb-4">{uc.icon}</div>
              <h4
                className="mb-1.5"
                style={{
                  fontFamily: "var(--font-syne)",
                  fontWeight: 600,
                  fontSize: "17px",
                  letterSpacing: "-.01em",
                }}
              >
                {uc.title}
              </h4>
              <p style={{ color: "var(--text-3)", fontSize: "13px", lineHeight: 1.5 }}>{uc.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
