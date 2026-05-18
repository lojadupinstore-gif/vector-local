const STEPS = [
  {
    n: "01",
    title: "Envie a arte.",
    body: "Arraste o PNG, JPG ou WebP. Funciona com Midjourney, ChatGPT, Canva ou foto de tela.",
    det: "↳ Aceita até 20 MB",
  },
  {
    n: "02",
    title: "Escolha o destino.",
    body: "Camiseta, logo, adesivo, corte ou sublimação. Cada uso tem uma calibração diferente.",
    det: "↳ 5 presets otimizados",
  },
  {
    n: "03",
    title: "Baixe o vetor.",
    body: "SVG limpo + PNG transparente. Pronto para mandar para a gráfica sem volta.",
    det: "↳ Download em 30–90s",
  },
]

export function LandingHowItWorks() {
  return (
    <section id="como" style={{ padding: "120px 0" }}>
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
            Três passos.
            <br />
            Sessenta segundos.
          </h2>
          <p style={{ color: "var(--text-2)", maxWidth: "60ch", margin: "0 auto", fontSize: "18px" }}>
            Sem prompt complexo. Sem download de plugin. Sem aprender Illustrator.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[22px]">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="rounded-[18px] p-9 relative"
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--line)",
              }}
            >
              <div
                className="absolute top-[18px] right-6 select-none pointer-events-none"
                style={{
                  fontFamily: "var(--font-syne)",
                  fontWeight: 700,
                  fontSize: "96px",
                  lineHeight: 0.85,
                  color: "transparent",
                  WebkitTextStroke: "1px var(--line-2)",
                  letterSpacing: "-.04em",
                }}
              >
                {s.n}
              </div>
              <h3
                className="mt-[60px] mb-2"
                style={{
                  fontFamily: "var(--font-syne)",
                  fontWeight: 600,
                  fontSize: "22px",
                  letterSpacing: "-.01em",
                }}
              >
                {s.title}
              </h3>
              <p style={{ color: "var(--text-2)", fontSize: "15px" }}>{s.body}</p>
              <div
                className="mt-3.5 pt-3.5"
                style={{
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: "11px",
                  color: "var(--text-3)",
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  borderTop: "1px dashed var(--line-2)",
                }}
              >
                {s.det}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
