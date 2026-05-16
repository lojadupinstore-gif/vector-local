"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const FAQS = [
  {
    q: "Preciso de conta para usar o diagnóstico gratuito?",
    a: "Não. O diagnóstico da imagem é 100% gratuito e não exige cadastro. Você só precisa criar uma conta para baixar o arquivo vetorizado.",
  },
  {
    q: "Quais formatos de saída são gerados?",
    a: "O VectorFy gera SVG profissional compatível com Adobe Illustrator, CorelDRAW, Inkscape e qualquer software que aceite vetores. Para casos como corte, o caminho é otimizado para plotters.",
  },
  {
    q: "O que acontece se a vetorização falhar?",
    a: "Seus créditos são devolvidos automaticamente e você recebe um email de notificação. Não cobramos por erros.",
  },
  {
    q: "Por quanto tempo ficam disponíveis os arquivos?",
    a: "Usuários do plano gratuito têm acesso por 30 dias. Assinantes têm acesso por 90 dias a partir da data de criação.",
  },
  {
    q: "Créditos mensais acumulam entre os meses?",
    a: "Não. Os créditos mensais são renovados a cada ciclo de cobrança. Créditos comprados avulsos não expiram.",
  },
  {
    q: "O VectorFy funciona com qualquer tipo de imagem?",
    a: "Funciona melhor com arte de IA (logos, estampas, ícones, ilustrações). Fotos realistas têm resultado limitado — o diagnóstico gratuito avalia a compatibilidade antes da cobrança.",
  },
]

export function LandingFAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="px-4 py-20 bg-zinc-900/20">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 text-center mb-12">Perguntas frequentes</h2>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <div key={i} className="rounded-xl border border-zinc-800 overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left text-zinc-200 hover:text-zinc-100 transition-colors"
              >
                <span className="font-medium text-sm">{faq.q}</span>
                <ChevronDown className={cn("w-4 h-4 text-zinc-500 flex-shrink-0 transition-transform", open === i && "rotate-180")} />
              </button>
              {open === i && (
                <div className="px-5 pb-4 text-zinc-400 text-sm leading-relaxed border-t border-zinc-800 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
