"use client"

import { useState } from "react"

const USE_CASES = ["LOGO", "CAMISETA", "ADESIVO", "CORTE", "SUBLIMACAO", "PREMIUM"]
const USER_ID = "local-test-user"

type Step = "upload" | "diagnosed" | "done"

export function ValidarClient() {
  const [file, setFile] = useState<File | null>(null)
  const [useCase, setUseCase] = useState("LOGO")
  const [quality, setQuality] = useState("PADRAO")
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<Step>("upload")
  const [diag, setDiag] = useState<Record<string, unknown> | null>(null)
  const [job, setJob] = useState<Record<string, unknown> | null>(null)
  const [svgUrl, setSvgUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleDiagnosticar() {
    if (!file) return
    setLoading(true)
    setError(null)
    try {
      const imageBase64 = await fileToBase64(file)
      const res = await fetch("/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, useCase, userId: USER_ID }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? res.statusText)
      setJob(data.job)
      setDiag(data.diagnostico)
      setStep("diagnosed")
    } catch (e) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  async function handleVetorizar() {
    if (!job) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/vetorizar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: job.id, quality }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? res.statusText)
      setSvgUrl(data.job?.outputSvgUrl ?? null)
      setStep("done")
    } catch (e) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setStep("upload")
    setFile(null)
    setDiag(null)
    setJob(null)
    setSvgUrl(null)
    setError(null)
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Vectorfy — Validação Local</h1>
      <p style={styles.sub}>SKIP_AUTH=true · usuário: {USER_ID}</p>

      {step === "upload" && (
        <div style={styles.card}>
          <h2 style={styles.h2}>1. Selecione a imagem</h2>
          <input
            type="file"
            accept="image/*"
            onChange={e => setFile(e.target.files?.[0] ?? null)}
            style={styles.input}
          />
          {file && <p style={styles.info}>Arquivo: {file.name} ({(file.size / 1024).toFixed(1)} KB)</p>}
          <div style={styles.row}>
            <label style={styles.label}>Tipo:</label>
            <select value={useCase} onChange={e => setUseCase(e.target.value)} style={styles.select}>
              {USE_CASES.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <button onClick={handleDiagnosticar} disabled={!file || loading} style={styles.btn}>
            {loading ? "Analisando via OpenRouter..." : "Diagnosticar"}
          </button>
        </div>
      )}

      {step === "diagnosed" && diag && (
        <div style={styles.card}>
          <h2 style={styles.h2}>2. Diagnóstico (OpenRouter AI)</h2>
          <pre style={styles.pre}>{JSON.stringify(diag, null, 2)}</pre>
          <div style={styles.row}>
            <label style={styles.label}>Qualidade:</label>
            <select value={quality} onChange={e => setQuality(e.target.value)} style={styles.select}>
              <option value="PADRAO">PADRAO — 1 crédito</option>
              <option value="SUPERIOR">SUPERIOR — 2 créditos</option>
            </select>
          </div>
          <div style={styles.row}>
            <button onClick={handleVetorizar} disabled={loading} style={styles.btn}>
              {loading ? "Vetorizando (stub)..." : "Vetorizar"}
            </button>
            <button onClick={reset} style={styles.btnSecondary}>Recomeçar</button>
          </div>
        </div>
      )}

      {step === "done" && (
        <div style={styles.card}>
          <h2 style={styles.h2}>3. SVG Gerado</h2>
          {svgUrl ? (
            <>
              <img src={svgUrl} alt="SVG output" style={styles.preview} />
              <div style={styles.row}>
                <a href={svgUrl} download="output.svg" style={styles.btn}>Download SVG</a>
                <button onClick={reset} style={styles.btnSecondary}>Nova vetorização</button>
              </div>
              <p style={styles.info}>URL: {svgUrl}</p>
            </>
          ) : (
            <p style={styles.info}>SVG gerado mas URL não disponível. Job: <pre style={styles.pre}>{JSON.stringify(job, null, 2)}</pre></p>
          )}
        </div>
      )}

      {error && (
        <div style={styles.error}>
          <strong>Erro:</strong> {error}
          <button onClick={() => setError(null)} style={{ marginLeft: 8 }}>×</button>
        </div>
      )}
    </div>
  )
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

const styles: Record<string, React.CSSProperties> = {
  page:         { fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "40px auto", padding: "0 20px", color: "#1e293b" },
  title:        { fontSize: 24, fontWeight: 700, marginBottom: 4 },
  sub:          { fontSize: 13, color: "#64748b", marginBottom: 24 },
  card:         { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: 20, marginBottom: 20 },
  h2:           { fontSize: 16, fontWeight: 600, marginBottom: 12 },
  input:        { display: "block", marginBottom: 12 },
  info:         { fontSize: 13, color: "#64748b", marginTop: 8 },
  row:          { display: "flex", gap: 8, alignItems: "center", marginTop: 12 },
  label:        { fontSize: 14, minWidth: 48 },
  select:       { padding: "4px 8px", borderRadius: 4, border: "1px solid #cbd5e1" },
  btn:          { padding: "8px 16px", background: "#6366f1", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 14, textDecoration: "none" },
  btnSecondary: { padding: "8px 16px", background: "#e2e8f0", color: "#1e293b", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 14 },
  pre:          { background: "#1e293b", color: "#e2e8f0", padding: 12, borderRadius: 6, fontSize: 12, overflow: "auto", maxHeight: 300 },
  preview:      { width: "100%", border: "1px solid #e2e8f0", borderRadius: 4, marginBottom: 12 },
  error:        { background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 6, padding: "10px 14px", color: "#dc2626", marginTop: 12 },
}
