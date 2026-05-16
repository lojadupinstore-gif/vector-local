export function LandingHowItWorks() {
  const steps = [
    { number: "01", title: "Envie sua imagem", description: "PNG, JPG ou WebP de até 20MB. Drag & drop ou clique para selecionar." },
    { number: "02", title: "Escolha o uso", description: "Logo, camiseta, adesivo, corte ou sublimação. A IA ajusta os parâmetros automaticamente." },
    { number: "03", title: "Baixe o vetor", description: "SVG profissional pronto em menos de 60 segundos. Compatível com Illustrator, CorelDRAW e mais." },
  ]

  return (
    <section id="como-funciona" className="px-4 py-20 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">Como funciona</h2>
        <p className="text-zinc-400 mt-4">Três passos. Sessenta segundos. SVG profissional.</p>
      </div>

      <div className="relative">
        {/* Linha conectora */}
        <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4">
              <div className="relative w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                <span className="text-amber-400 font-bold text-lg">{step.number}</span>
              </div>
              <div>
                <h3 className="font-semibold text-zinc-100 mb-2">{step.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
