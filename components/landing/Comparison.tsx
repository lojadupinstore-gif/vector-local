import { Check, X } from "lucide-react"

const ROWS = [
  { feature: "Preserva cores originais", vectorfy: true, comum: false },
  { feature: "Remove ruídos e artefatos", vectorfy: true, comum: false },
  { feature: "Valida qualidade antes do pagamento", vectorfy: true, comum: false },
  { feature: "Formatos profissionais (SVG limpo)", vectorfy: true, comum: "parcial" },
  { feature: "Orientado por finalidade de uso", vectorfy: true, comum: false },
  { feature: "Diagnóstico de compatibilidade", vectorfy: true, comum: false },
]

export function LandingComparison() {
  return (
    <section className="px-4 py-20 bg-zinc-900/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">VectorFy vs ferramenta comum</h2>
        </div>

        <div className="rounded-2xl border border-zinc-800 overflow-hidden">
          <div className="grid grid-cols-3 bg-zinc-900 px-6 py-4 text-sm font-semibold text-zinc-300">
            <span>Recurso</span>
            <span className="text-center text-amber-400">VectorFy</span>
            <span className="text-center text-zinc-500">Ferramenta comum</span>
          </div>

          {ROWS.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-3 px-6 py-4 text-sm border-t border-zinc-800 ${i % 2 === 0 ? "" : "bg-zinc-900/30"}`}
            >
              <span className="text-zinc-300">{row.feature}</span>
              <span className="flex justify-center">
                <Check className="w-5 h-5 text-emerald-400" />
              </span>
              <span className="flex justify-center">
                {row.comum === true ? (
                  <Check className="w-5 h-5 text-emerald-400" />
                ) : row.comum === "parcial" ? (
                  <span className="text-amber-400 text-xs font-medium">Parcial</span>
                ) : (
                  <X className="w-5 h-5 text-red-400" />
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
