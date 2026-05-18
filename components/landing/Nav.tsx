"use client"

import { useState } from "react"
import Link from "next/link"

const NAV_LINKS = [
  { href: "#ba", label: "Início" },
  { href: "#como", label: "Como funciona" },
  { href: "#usos", label: "Casos de uso" },
  { href: "#precos", label: "Preços" },
  { href: "#faq", label: "FAQ" },
]

export function LandingNav() {
  const [open, setOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-[14px] border-b"
      style={{
        background: "rgba(10,10,10,.55)",
        borderColor: "rgba(255,255,255,.04)",
      }}
    >
      <div className="max-w-[1240px] mx-auto px-7 h-[68px] flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-bold text-[19px] tracking-[-0.01em]"
          style={{ fontFamily: "var(--font-syne)" }}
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

        {/* Pill nav */}
        <ul
          className="hidden md:flex gap-1.5 items-center rounded-full px-1 py-1 list-none"
          style={{
            background: "rgba(255,255,255,.03)",
            border: "1px solid var(--line)",
          }}
        >
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block px-4 py-2 text-sm rounded-full transition-all"
                style={{ color: "var(--text-2)" }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color =
                    "var(--text)"
                  ;(e.currentTarget as HTMLElement).style.background =
                    "rgba(255,255,255,.04)"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color =
                    "var(--text-2)"
                  ;(e.currentTarget as HTMLElement).style.background = ""
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#"
          className="hidden md:inline-flex items-center gap-2.5 px-[22px] py-3 rounded-full font-semibold text-sm transition-all hover:-translate-y-px"
          style={{
            background: "var(--amber)",
            color: "#1A1306",
            fontFamily: "var(--font-manrope)",
          }}
        >
          Analisar minha arte
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14m-6-6 6 6-6 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2"
          style={{ color: "var(--text-2)" }}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6 6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 6h16M4 12h16M4 18h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-5 py-4 space-y-3 border-t"
          style={{ background: "var(--bg-2)", borderColor: "var(--line)" }}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block py-1 transition-colors"
              style={{ color: "var(--text-2)" }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#"
            className="block w-full text-center py-3 rounded-full font-semibold text-sm mt-2"
            style={{ background: "var(--amber)", color: "#1A1306" }}
            onClick={() => setOpen(false)}
          >
            Analisar minha arte
          </a>
        </div>
      )}
    </nav>
  )
}
