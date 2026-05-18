import Link from "next/link"

export function LandingFooter() {
  return (
    <footer
      style={{
        padding: "60px 0 40px",
        borderTop: "1px solid var(--line)",
        color: "var(--text-3)",
      }}
    >
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        <div className="flex justify-between items-end gap-10 flex-wrap">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2.5 font-bold text-[19px] tracking-[-0.01em]"
              style={{ fontFamily: "var(--font-syne)", color: "var(--text)" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 12 L9 6 L15 18 L21 12"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="1.5" y="10.5" width="3" height="3" fill="#F59E0B" />
                <rect x="7.5" y="4.5" width="3" height="3" fill="#F59E0B" />
                <rect x="13.5" y="16.5" width="3" height="3" fill="#F59E0B" />
                <rect x="19.5" y="10.5" width="3" height="3" fill="#F59E0B" />
              </svg>
              VectorFy
            </Link>
            <div
              className="mt-2"
              style={{
                fontFamily: "var(--font-manrope)",
                fontSize: "14px",
                color: "var(--text-2)",
              }}
            >
              De arte de IA a arquivo profissional. Em 60 segundos.
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-7 text-sm">
            <Link href="#" className="hover:text-[var(--text)] transition-colors">
              Termos
            </Link>
            <Link href="#" className="hover:text-[var(--text)] transition-colors">
              Privacidade
            </Link>
            <Link href="#" className="hover:text-[var(--text)] transition-colors">
              Suporte
            </Link>
            <Link href="#" className="hover:text-[var(--text)] transition-colors">
              Status
            </Link>
          </div>
        </div>

        <div
          className="flex justify-between flex-wrap gap-3.5 mt-8 pt-6"
          style={{
            fontFamily: "var(--font-jetbrains-mono)",
            fontSize: "11px",
            letterSpacing: ".08em",
            color: "var(--text-3)",
            borderTop: "1px dashed var(--line)",
          }}
        >
          <span>© 2026 VectorFy · Feito no Brasil</span>
          <span>Seus dados são tratados conforme a LGPD.</span>
        </div>
      </div>
    </footer>
  )
}
