"use client"

import { useState, useRef, useEffect } from "react"

const CHIPS = [
  {
    key: "camiseta",
    label: "Camiseta",
    icon: (
      <svg className="hero-chip-ico" viewBox="0 0 24 24" fill="none">
        <path d="M7 4 4 7v13h16V7l-3-3-2 2h-6L7 4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
    art: (
      <svg width="150" height="150" viewBox="0 0 160 160" fill="none">
        <path d="M 56 38 L 20 52 L 30 74 L 50 68 L 50 148 L 110 148 L 110 68 L 130 74 L 140 52 L 104 38 Q 80 22 56 38 Z" stroke="#F59E0B" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M 64 42 Q 80 62 96 42" stroke="#F59E0B" strokeWidth="2.5" fill="none" />
      </svg>
    ),
  },
  {
    key: "logo",
    label: "Logo",
    icon: (
      <svg className="hero-chip-ico" viewBox="0 0 24 24" fill="none">
        <path d="m4 12 8-8 8 8-8 8-8-8z M8 12l4-4 4 4-4 4-4-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
    art: (
      <svg width="150" height="150" viewBox="0 0 160 160" fill="none">
        <path d="M 80 12 L 148 80 L 80 148 L 12 80 Z" stroke="#F59E0B" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M 80 46 L 114 80 L 80 114 L 46 80 Z" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: "adesivo",
    label: "Adesivo",
    icon: (
      <svg className="hero-chip-ico" viewBox="0 0 24 24" fill="none">
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
    art: (
      <svg width="150" height="150" viewBox="0 0 160 160" fill="none">
        <path d="M 80 14 L 136 47 L 136 113 L 80 146 L 24 113 L 24 47 Z" stroke="#F59E0B" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M 80 44 L 112 62 L 112 98 L 80 116 L 48 98 L 48 62 Z" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: "corte",
    label: "Corte",
    icon: (
      <svg className="hero-chip-ico" viewBox="0 0 24 24" fill="none">
        <circle cx="6" cy="7" r="3" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="6" cy="17" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 9l12 8M8 15l12-8" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
    art: (
      <svg width="150" height="150" viewBox="0 0 160 160" fill="none">
        <circle cx="36" cy="46" r="28" stroke="#F59E0B" strokeWidth="2.5" />
        <circle cx="36" cy="46" r="15" stroke="#F59E0B" strokeWidth="2" />
        <circle cx="36" cy="114" r="28" stroke="#F59E0B" strokeWidth="2.5" />
        <circle cx="36" cy="114" r="15" stroke="#F59E0B" strokeWidth="2" />
        <path d="M 62 48 C 68 52 72 62 74 68 C 96 70 130 66 154 62 L 154 58 C 130 56 96 56 74 60 C 72 56 66 46 62 48 Z" stroke="#F59E0B" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 62 112 C 68 108 72 98 74 92 C 96 90 130 94 154 98 L 154 102 C 130 104 96 104 74 100 C 72 104 66 114 62 112 Z" stroke="#F59E0B" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="74" cy="80" r="8" stroke="#F59E0B" strokeWidth="2.2" />
        <circle cx="74" cy="80" r="3.5" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    key: "sublimacao",
    label: "Sublimação",
    icon: (
      <svg className="hero-chip-ico" viewBox="0 0 24 24" fill="none">
        <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6v-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
    art: (
      <svg width="150" height="150" viewBox="0 0 160 160" fill="none">
        <rect x="18" y="10" width="124" height="38" rx="8" stroke="#F59E0B" strokeWidth="2.5" />
        <path d="M 50 56 Q 60 44 70 56" stroke="#F59E0B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 90 56 Q 100 44 110 56" stroke="#F59E0B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 58 72 L 22 86 L 34 108 L 52 102 L 52 150 L 108 150 L 108 102 L 126 108 L 138 86 L 102 72 Q 80 58 58 72 Z" stroke="#F59E0B" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M 68 74 Q 80 90 92 74" stroke="#F59E0B" strokeWidth="2.5" fill="none" />
      </svg>
    ),
  },
]

export function LandingHero() {
  const [active, setActive] = useState(0)
  const artRef = useRef<HTMLDivElement>(null)
  const showcaseRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const mx = useRef(0)
  const my = useRef(0)
  const isHovering = useRef(false)
  const baseRY = useRef(0)
  const rafId = useRef(0)

  useEffect(() => {
    function tick() {
      if (artRef.current) {
        if (!isHovering.current) {
          baseRY.current += 0.22
          artRef.current.style.transform = `rotateY(${baseRY.current}deg)`
        } else {
          artRef.current.style.transform = `rotateY(${mx.current * 35}deg) rotateX(${-my.current * 22}deg)`
        }
      }
      rafId.current = requestAnimationFrame(tick)
    }
    rafId.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId.current)
  }, [])

  useEffect(() => {
    const el = showcaseRef.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      mx.current = (e.clientX - r.left - r.width / 2) / (r.width / 2)
      my.current = (e.clientY - r.top - r.height / 2) / (r.height / 2)
      isHovering.current = true
    }
    const onLeave = () => { isHovering.current = false }
    el.addEventListener("mousemove", onMove)
    el.addEventListener("mouseleave", onLeave)
    return () => {
      el.removeEventListener("mousemove", onMove)
      el.removeEventListener("mouseleave", onLeave)
    }
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    const grid = gridRef.current
    if (!hero || !grid) return
    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect()
      grid.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%")
      grid.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%")
    }
    document.addEventListener("mousemove", onMove)
    return () => document.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        position: "relative",
        padding: "140px 0 80px",
        minHeight: "100vh",
        overflow: "hidden",
        isolation: "isolate",
      }}
    >
      <div ref={gridRef} aria-hidden className="hero-bg-grid" />
      <div aria-hidden className="hero-stars" />
      <div aria-hidden className="hero-vignette" />

      <div className="hero-inner">
        <span className="hero-eyebrow-badge">
          <span className="hero-eyebrow-dot" />
          Escala suas vendas de personalizados
        </span>

        <h1 className="hero-h1">
          Sua arte de IA
          <br />
          ficou <span className="hero-accent">linda</span>.
          <br />
          O arquivo que a gráfica recusou, não.
        </h1>

        <p className="hero-sub">
          Envie o PNG, diga para que vai usar e receba o{" "}
          <strong style={{ color: "var(--text)", fontWeight: 600 }}>SVG pronto</strong> para
          gráfica, plotter, Cricut ou sublimação.
          <br />
          Diagnóstico gratuito — sem cartão, sem cadastro.
        </p>

        <div className="hero-cta-row">
          <a href="#diag" className="hero-btn-amber">
            Analisar minha arte grátis
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#como" className="hero-btn-ghost">
            Ver como funciona
          </a>
        </div>

        <p className="hero-micro">
          Sem cadastro · Sem cartão · Resultado em{" "}
          <span style={{ color: "var(--amber)" }}>60s</span>
        </p>

        <div className="hero-chips">
          {CHIPS.map((chip, i) => (
            <button
              key={chip.key}
              className={`hero-chip${active === i ? " is-on" : ""}`}
              onClick={() => {
                baseRY.current = 0
                setActive(i)
              }}
            >
              {chip.icon}
              {chip.label}
            </button>
          ))}
        </div>

        <div ref={showcaseRef} className="hero-showcase">
          <div
            ref={artRef}
            className="hero-showcase-art"
            style={{ transformStyle: "preserve-3d", willChange: "transform" }}
          >
            <div className="hero-showcase-glow" />
            <div key={active} className="hero-art-enter">
              {CHIPS[active].art}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
