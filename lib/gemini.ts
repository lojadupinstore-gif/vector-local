import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai"
import type { DiagnosticoResult } from "@/types"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export const geminiVision = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
  safetySettings: [
    { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
    { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
  ],
})

const DIAGNOSTICO_PROMPT = `Você é um especialista em arte gráfica para impressão, estamparia, corte e identidade visual.
Analise esta imagem e retorne SOMENTE um objeto JSON válido, sem markdown, sem blocos de código, sem explicações.

Formato exato do JSON:
{
  "type": "logo|ilustracao|estampa|lettering|icone|misto",
  "complexity": "baixa|media|alta",
  "colors": <número inteiro entre 1 e 64>,
  "hasText": <true|false>,
  "hasBackground": <true|false>,
  "hasGradient": <true|false>,
  "hasNoise": <true|false>,
  "risk": "baixo|medio|alto",
  "recommendedQuality": "RAPIDO|PROFISSIONAL|PREMIUM",
  "compatibleUseCases": ["LOGO","CAMISETA","ADESIVO","CORTE","SUBLIMACAO","PREMIUM"],
  "incompatibleUseCases": [],
  "warnings": ["aviso 1 em português", "aviso 2 em português"],
  "summary": "Uma frase curta descrevendo a imagem para o usuário"
}

Regras:
- complexity ALTA: +12 cores, gradientes complexos, texturas, sombras
- complexity BAIXA: formas simples, até 4 cores sólidas, sem fundo
- risk ALTO se hasText=true E complexity=alta
- CORTE incompatível se complexity=alta ou muitos detalhes finos
- recommendedQuality=PREMIUM obrigatório se hasGradient=true E useCase não for CORTE
- warnings deve listar em português simples os problemas encontrados (máx 3 avisos)
- summary deve ser amigável e em português`

export async function analisarImagem(imageBase64: string, mimeType: string = "image/png"): Promise<DiagnosticoResult> {
  const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, "")

  const result = await geminiVision.generateContent([
    {
      inlineData: {
        data: cleanBase64,
        mimeType,
      },
    },
    DIAGNOSTICO_PROMPT,
  ])

  const text = result.response.text().trim()
  const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim()

  try {
    return JSON.parse(cleaned) as DiagnosticoResult
  } catch {
    throw new Error(`Gemini retornou JSON inválido: ${cleaned.slice(0, 200)}`)
  }
}
