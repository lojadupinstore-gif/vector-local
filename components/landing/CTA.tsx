"use client"

import { Uploader } from "@/components/vetorizador/Uploader"
import { toast } from "sonner"
import type { UseCase } from "@/types"

export function LandingCTA() {
  async function handleDiagnostico(imageBase64: string, useCase: UseCase) {
    toast.info("Role até o topo para ver o resultado do diagnóstico!")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section className="px-4 py-24 text-center">
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">
            Analise sua primeira arte <span className="text-amber-400">grátis.</span>{" "}
            <span className="text-zinc-500">Sem cartão.</span>
          </h2>
          <p className="text-zinc-400 mt-4">
            Veja exatamente o que vai acontecer com sua imagem antes de qualquer pagamento.
          </p>
        </div>

        <Uploader onDiagnostico={handleDiagnostico} />

        <p className="text-zinc-600 text-sm">
          Ao continuar, você concorda com nossos{" "}
          <a href="#" className="text-zinc-500 hover:text-zinc-300 underline">Termos de Uso</a>{" "}
          e{" "}
          <a href="#" className="text-zinc-500 hover:text-zinc-300 underline">Política de Privacidade</a>.
        </p>
      </div>
    </section>
  )
}
