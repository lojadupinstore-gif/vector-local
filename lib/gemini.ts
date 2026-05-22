import type { DiagnosticoResult } from "@/types"

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
const MODEL = "qwen/qwen3-vl-8b-instruct"

async function callVision(imageBase64: string, mimeType: string, prompt: string): Promise<string> {
  const dataUrl = `data:${mimeType};base64,${imageBase64}`

  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
      "X-Title": "VectorFy Local",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: "user",
          content: [
            { type: "image_url", image_url: { url: dataUrl } },
            { type: "text", text: prompt },
          ],
        },
      ],
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`OpenRouter ${res.status}: ${err}`)
  }

  const data = await res.json()
  return data.choices[0].message.content as string
}

function cleanJson(raw: string): string {
  return raw
    .replace(/<think>[\s\S]*?<\/think>/g, "")
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim()
}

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
  "recommendedQuality": "PADRAO|SUPERIOR",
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
- recommendedQuality=SUPERIOR obrigatório se hasGradient=true ou complexity=alta
- recommendedQuality=PADRAO se complexity=baixa e sem gradiente
- warnings deve listar em português simples os problemas encontrados (máx 3 avisos)
- summary deve ser amigável e em português`

export async function analisarImagem(imageBase64: string, mimeType: string = "image/png"): Promise<DiagnosticoResult> {
  const clean = imageBase64.replace(/^data:[^;]+;base64,/, "")
  const text = await callVision(clean, mimeType, DIAGNOSTICO_PROMPT)

  try {
    return JSON.parse(cleanJson(text)) as DiagnosticoResult
  } catch {
    throw new Error(`OpenRouter retornou JSON inválido: ${cleanJson(text).slice(0, 200)}`)
  }
}

const VALIDACAO_PROMPT = `Você é um especialista em qualidade gráfica de arquivos vetoriais para impressão profissional.
Analise esta imagem e avalie se ela tem boa qualidade para vetorização profissional.

Retorne SOMENTE um JSON válido, sem markdown, sem explicações.

Formato:
{
  "fidelity": <0-100>,
  "editability": <0-100>,
  "printReady": <true|false>,
  "cutReady": <true|false>,
  "issues": ["aviso curto em pt-BR"]
}

Critérios:
- fidelity < 70 = problema sério de qualidade
- printReady=false se houver cores estourando, ruído visível, ou elementos quebrados
- cutReady=false se houver gradientes, muitos detalhes finos ou ruído
- issues: lista curta (máx 3), vazia se sem problemas, linguagem leiga`

export async function validarSVG(imageUrl: string): Promise<{
  fidelity: number
  editability: number
  printReady: boolean
  cutReady: boolean
  issues: string[]
}> {
  const response = await fetch(imageUrl)
  if (!response.ok) throw new Error("Erro ao buscar imagem para validação")
  const base64 = Buffer.from(await response.arrayBuffer()).toString("base64")

  const text = await callVision(base64, "image/png", VALIDACAO_PROMPT)

  try {
    return JSON.parse(cleanJson(text))
  } catch {
    throw new Error(`OpenRouter retornou JSON inválido na validação: ${cleanJson(text).slice(0, 200)}`)
  }
}
