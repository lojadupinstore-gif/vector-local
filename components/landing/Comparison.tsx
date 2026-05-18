export function LandingComparison() {
  return (
    <section
      id="ba"
      className="relative"
      style={{ padding: "120px 0", position: "relative" }}
    >
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        {/* Header */}
        <div className="text-center mb-14">
          <h2
            style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 700,
              fontSize: "clamp(34px,4.4vw,56px)",
              lineHeight: 1.04,
              letterSpacing: "-.02em",
              margin: "18px auto 14px",
              maxWidth: "22ch",
            }}
          >
            PNG para tela.
            <br />
            SVG para a gráfica.
          </h2>
          <p style={{ color: "var(--text-2)", maxWidth: "60ch", margin: "0 auto", fontSize: "18px" }}>
            A diferença entre uma camiseta vendida e um pedido devolvido cabe na extensão do
            arquivo.
          </p>
        </div>

        {/* BA grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{
            border: "1px solid var(--line)",
            borderRadius: "18px",
            overflow: "hidden",
            background: "#0C0C0E",
          }}
        >
          {/* PNG side */}
          <div
            className="p-12 flex flex-col justify-between"
            style={{
              minHeight: "340px",
              background:
                "repeating-linear-gradient(45deg,#0E0E10 0,#0E0E10 14px,#101013 14px,#101013 28px)",
            }}
          >
            <div
              className="flex justify-between items-center"
              style={{
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: "11px",
                letterSpacing: ".15em",
                textTransform: "uppercase",
                color: "var(--text-3)",
              }}
            >
              <span
                style={{
                  padding: "5px 10px",
                  border: "1px solid var(--line-2)",
                  borderRadius: "999px",
                }}
              >
                Antes · PNG 800px
              </span>
              <span>72 DPI</span>
            </div>

            <div className="flex items-center justify-center my-5">
              <svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" style={{ width: "60%" }}>
                <defs>
                  <filter id="blur-png" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="4.5" />
                  </filter>
                </defs>
                <g filter="url(#blur-png)" opacity="0.72">
                  <path d="M 100 14 L 178 76 L 100 138 L 22 76 Z" fill="#71717A" />
                  <path d="M 100 42 L 138 76 L 100 110 L 62 76 Z" fill="#A1A1A6" />
                </g>
              </svg>
            </div>

            <div>
              <h3
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "var(--text-2)",
                }}
              >
                Borrado. Pixelado. Rejeitado.
              </h3>
              <p className="mt-1.5" style={{ color: "var(--text-3)", fontSize: "13px" }}>
                Resolução fixa. Amplia e perde qualidade. Gráfica devolve.
              </p>
            </div>
          </div>

          {/* SVG side */}
          <div
            className="p-12 flex flex-col justify-between"
            style={{
              minHeight: "340px",
              background: "#0E0E10",
              borderLeft: "1px solid var(--line)",
            }}
          >
            <div
              className="flex justify-between items-center"
              style={{
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: "11px",
                letterSpacing: ".15em",
                textTransform: "uppercase",
                color: "var(--text-3)",
              }}
            >
              <span
                style={{
                  padding: "5px 10px",
                  border: "1px solid var(--amber)",
                  borderRadius: "999px",
                  color: "var(--amber)",
                }}
              >
                Depois · SVG Vetorial
              </span>
              <span>∞ DPI</span>
            </div>

            <div className="flex items-center justify-center my-5">
              <svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" style={{ width: "60%" }}>
                <path
                  d="M 100 14 L 178 76 L 100 138 L 22 76 Z"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M 100 42 L 138 76 L 100 110 L 62 76 Z"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <rect x="97" y="11" width="6" height="6" fill="#0E0E10" stroke="#F59E0B" strokeWidth="1.5" />
                <rect x="97" y="123" width="6" height="6" fill="#0E0E10" stroke="#F59E0B" strokeWidth="1.5" />
                <rect x="175" y="73" width="6" height="6" fill="#0E0E10" stroke="#F59E0B" strokeWidth="1.5" />
                <rect x="19" y="73" width="6" height="6" fill="#0E0E10" stroke="#F59E0B" strokeWidth="1.5" />
                <circle cx="100" cy="76" r="3.5" fill="#F59E0B" />
              </svg>
            </div>

            <div>
              <h3
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "var(--text)",
                }}
              >
                Nítido em qualquer escala. Aprovado na primeira.
              </h3>
              <p className="mt-1.5" style={{ color: "var(--text-2)", fontSize: "13px" }}>
                Caminhos vetoriais limpos. Cores calibradas. Pronto para o destino certo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
