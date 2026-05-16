"use client"

import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, ImageIcon, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { UseCase } from "@/types"

const USE_CASES: { id: UseCase; label: string; icon: string }[] = [
  { id: "LOGO", label: "Logo", icon: "🏷️" },
  { id: "CAMISETA", label: "Camiseta", icon: "👕" },
  { id: "ADESIVO", label: "Adesivo", icon: "🎯" },
  { id: "CORTE", label: "Corte/Plotter", icon: "✂️" },
  { id: "SUBLIMACAO", label: "Sublimação", icon: "🎨" },
]

interface UploaderProps {
  onDiagnostico: (imageBase64: string, useCase: UseCase) => void
  loading?: boolean
}

export function Uploader({ onDiagnostico, loading }: UploaderProps) {
  const [preview, setPreview] = useState<string | null>(null)
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase>("LOGO")
  const [error, setError] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null)
    const file = acceptedFiles[0]
    if (!file) return

    if (file.size > 20 * 1024 * 1024) {
      setError("Arquivo muito grande. Máximo 20MB.")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const base64 = e.target?.result as string
      setPreview(base64)
    }
    reader.readAsDataURL(file)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/png": [], "image/jpeg": [], "image/webp": [] },
    maxFiles: 1,
  })

  function handleSubmit() {
    if (!preview) return
    onDiagnostico(preview, selectedUseCase)
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-colors",
          isDragActive ? "border-amber-400 bg-amber-400/5" : "border-zinc-700 hover:border-zinc-500",
          preview && "border-amber-500 bg-amber-500/5"
        )}
      >
        <input {...getInputProps()} />
        {preview ? (
          <div className="space-y-3">
            <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg object-contain" />
            <p className="text-zinc-400 text-sm">Clique ou arraste para trocar</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-center">
              {isDragActive ? (
                <ImageIcon className="w-12 h-12 text-amber-400" />
              ) : (
                <Upload className="w-12 h-12 text-zinc-600" />
              )}
            </div>
            <div>
              <p className="text-zinc-200 font-medium">
                {isDragActive ? "Solte aqui!" : "Arraste sua imagem ou clique para selecionar"}
              </p>
              <p className="text-zinc-500 text-sm mt-1">PNG, JPG, WebP até 20MB</p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-400 text-sm">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      <div className="space-y-2">
        <p className="text-zinc-300 text-sm font-medium">Para qual uso é esta arte?</p>
        <div className="grid grid-cols-5 gap-2">
          {USE_CASES.map((uc) => (
            <button
              key={uc.id}
              onClick={() => setSelectedUseCase(uc.id)}
              className={cn(
                "flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all text-sm",
                selectedUseCase === uc.id
                  ? "border-amber-500 bg-amber-500/10 text-amber-400"
                  : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-zinc-500"
              )}
            >
              <span className="text-xl">{uc.icon}</span>
              <span className="font-medium text-xs">{uc.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!preview || loading}
        className={cn(
          "w-full py-3 rounded-xl font-semibold text-zinc-950 transition-all",
          preview && !loading
            ? "bg-amber-500 hover:bg-amber-400"
            : "bg-zinc-700 text-zinc-500 cursor-not-allowed"
        )}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin" />
            Analisando...
          </span>
        ) : (
          "Analisar gratuitamente"
        )}
      </button>
    </div>
  )
}
