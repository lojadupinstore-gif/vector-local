const VENDORS = [
  {
    label: "Cricut",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="m4 6 8 4 8-4-8-4-8 4z M4 12l8 4 8-4 M4 18l8 4 8-4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Silhouette",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    label: "Illustrator",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M4 4h16v16H4z M4 4l16 16M20 4 4 20" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    label: "Corel Draw",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="m8 12 3 3 5-6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Inkscape",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7 9h10M7 13h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "RDworks",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 7v10l8 4 8-4V7l-8-4-8 4z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="m4 7 8 4 8-4M12 11v10" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
]

export function LandingStrip() {
  return (
    <div
      className="py-[26px]"
      style={{
        background: "rgba(0,0,0,.15)",
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div className="max-w-[1240px] mx-auto px-7 flex gap-9 items-center justify-center flex-wrap">
        <span
          className="text-[11px] tracking-[.2em] uppercase mr-3"
          style={{ fontFamily: "var(--font-jetbrains-mono)", color: "var(--amber)" }}
        >
          Compatível com:
        </span>
        {VENDORS.map((v) => (
          <span
            key={v.label}
            className="inline-flex items-center gap-1.5 font-semibold text-sm tracking-[-0.01em] opacity-80 hover:opacity-100 transition-opacity"
            style={{ color: "var(--text-3)" }}
          >
            {v.icon}
            {v.label}
          </span>
        ))}
      </div>
    </div>
  )
}
