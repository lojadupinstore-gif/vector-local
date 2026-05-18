import Image from "next/image"

const TESTIMONIALS = [
  {
    quote:
      "A gráfica recusou três vezes seguidas. Passei pelo VectorFy, mandei o SVG no mesmo dia — aprovou na primeira. Já vendi 40 camisetas dessa estampa.",
    name: "Juliana M.",
    location: "Belo Horizonte · Camiseta",
    initial: "J",
  },
  {
    quote:
      "Eu pagava R$ 25 por arquivo para um designer converter. Em uma semana de VectorFy economizei o que pago de assinatura de seis meses.",
    name: "Ricardo P.",
    location: "Curitiba · Adesivo / Corte",
    initial: "R",
  },
  {
    quote:
      "Tinha medo de cobrar pelo serviço porque sempre dava algum problema no corte. Agora o Cricut reconhece de primeira. Triplicou minha margem.",
    name: "Amanda S.",
    location: "Recife · Plotter",
    initial: "A",
  },
]

export function LandingTestimonials() {
  return (
    <section style={{ padding: "120px 0 48px" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        {/* Social number */}
        <div className="text-center mb-0">
          <div
            style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 700,
              fontSize: "clamp(80px,11vw,160px)",
              lineHeight: 0.85,
              letterSpacing: "-.04em",
              background: "linear-gradient(180deg,var(--text) 0%,var(--text-3) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: "8px",
              marginTop: "24px",
              display: "inline-block",
            }}
          >
            12.480
            <sup
              style={{
                fontSize: ".4em",
                color: "var(--amber)",
                WebkitTextFillColor: "var(--amber)",
                verticalAlign: "super",
                marginLeft: "8px",
                fontWeight: 600,
              }}
            >
              +
            </sup>
          </div>
          <p
            style={{
              color: "var(--text-2)",
              maxWidth: "42ch",
              margin: "0 auto",
              fontSize: "18px",
            }}
          >
            arquivos vetorizados por revendedores que cansaram de receber arquivo rejeitado.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px] mt-[60px]">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-[18px] p-8"
              style={{
                border: "1px solid var(--line)",
                background: "var(--bg-2)",
              }}
            >
              <p
                className="mb-6"
                style={{
                  fontFamily: "var(--font-syne)",
                  fontWeight: 500,
                  fontSize: "18px",
                  lineHeight: 1.4,
                  letterSpacing: "-.01em",
                  color: "var(--text)",
                  textWrap: "pretty",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              <div
                className="flex items-center gap-3 pt-[18px]"
                style={{ borderTop: "1px solid var(--line)" }}
              >
                <div
                  className="flex-shrink-0 flex items-center justify-center rounded-full"
                  style={{
                    width: "38px",
                    height: "38px",
                    background: "linear-gradient(135deg,#27272A,#1A1A1D)",
                    border: "1px solid var(--line-2)",
                    fontFamily: "var(--font-syne)",
                    fontWeight: 700,
                    fontSize: "14px",
                    color: "var(--text-2)",
                  }}
                >
                  {t.initial}
                </div>
                <div style={{ fontSize: "13px" }}>
                  <div style={{ fontWeight: 600, color: "var(--text)" }}>{t.name}</div>
                  <div style={{ color: "var(--text-3)" }}>{t.location}</div>
                  <div
                    className="flex items-center gap-1.5 mt-1"
                    style={{
                      fontFamily: "var(--font-jetbrains-mono)",
                      fontSize: "11px",
                      letterSpacing: ".06em",
                      color: "var(--amber)",
                    }}
                  >
                    ⭐⭐⭐⭐⭐{" "}
                    <span style={{ color: "var(--text-3)" }}>5/5</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Proof gallery */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-[14px] mt-[48px]"
        >
          {["/proof-1.png", "/proof-2.png", "/proof-new.png"].map((src) => (
            <div
              key={src}
              className="rounded-[14px] overflow-hidden"
              style={{ border: "1px solid var(--line)", background: "var(--bg-2)", aspectRatio: "4/3", position: "relative" }}
            >
              <Image
                src={src}
                alt="Prova de resultado"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
