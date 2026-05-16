import type { UseCase, Quality } from "@/types"

export async function vectorizeImage(imageUrl: string, useCase: UseCase, quality: Quality): Promise<string> {
  const vtracerUrl = process.env.VTRACER_SERVICE_URL
  if (!vtracerUrl) throw new Error("VTRACER_SERVICE_URL não configurada")

  const imageResponse = await fetch(imageUrl)
  if (!imageResponse.ok) throw new Error(`Erro ao buscar imagem original: ${imageResponse.status}`)
  const imageBlob = await imageResponse.blob()

  const formData = new FormData()
  formData.append("file", imageBlob, "image.png")
  formData.append("use_case", useCase)
  formData.append("quality", quality)

  const response = await fetch(`${vtracerUrl}/vectorize`, {
    method: "POST",
    body: formData,
    signal: AbortSignal.timeout(120_000),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`VTracer error ${response.status}: ${error}`)
  }

  return response.text()
}
