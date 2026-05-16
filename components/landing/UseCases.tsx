import { Card, CardContent } from "@/components/ui/card"

const USE_CASES = [
  {
    icon: "🏷️",
    title: "Logo",
    description: "Vetores limpos com cores exatas para identidade visual profissional.",
  },
  {
    icon: "👕",
    title: "Camiseta / Estampa",
    description: "Otimizado para serigrafia e DTF com controle preciso de cores.",
  },
  {
    icon: "🎯",
    title: "Adesivo",
    description: "Fundo removido automaticamente, pronto para impressão e corte.",
  },
  {
    icon: "✂️",
    title: "Corte / Plotter",
    description: "Caminho de corte simplificado para Cricut, Silhouette e plotters.",
  },
  {
    icon: "🎨",
    title: "Sublimação",
    description: "Alta fidelidade de cor com suporte a gradientes e detalhes finos.",
  },
]

export function LandingUseCases() {
  return (
    <section id="casos-de-uso" className="px-4 py-20 bg-zinc-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">
            Arquivo certo para cada destino
          </h2>
          <p className="text-zinc-400 mt-4">
            Diga para que vai usar e o VectorFy entrega o SVG otimizado para aquele fim.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {USE_CASES.map((uc) => (
            <Card key={uc.title} className="border-zinc-800 hover:border-amber-500/30 transition-colors group">
              <CardContent className="p-5 text-center space-y-2">
                <div className="text-3xl group-hover:scale-110 transition-transform">{uc.icon}</div>
                <h3 className="font-semibold text-zinc-100 text-sm">{uc.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">{uc.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
