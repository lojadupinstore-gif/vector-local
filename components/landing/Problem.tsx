import { ImageOff, Weight, Palette } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const PROBLEMS = [
  {
    icon: ImageOff,
    title: "Resolução baixa",
    description: "PNGs de IA têm 72 DPI. Impressão profissional exige 300 DPI no mínimo. Resultado: arte pixelada e borrada.",
  },
  {
    icon: Weight,
    title: "Arquivo pesado",
    description: "Imagens raster com transparência chegam a 50MB. SVG vetorial tem o mesmo visual com menos de 500KB.",
  },
  {
    icon: Palette,
    title: "Cores incorretas",
    description: "RGB não é CMYK. Sua arte linda no monitor pode sair opaca e sem vida na impressão ou no plotter.",
  },
]

export function LandingProblem() {
  return (
    <section className="px-4 py-20 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">
          Por que seu PNG não serve para impressão profissional?
        </h2>
        <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
          Gráficas, plotters e sistemas de sublimação rejeitam imagens raster. Você precisa de um SVG.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {PROBLEMS.map((p) => (
          <Card key={p.title} className="border-zinc-800/50">
            <CardContent className="p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <p.icon className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="font-semibold text-zinc-100">{p.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{p.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
