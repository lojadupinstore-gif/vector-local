import { writeFile, mkdir } from "fs/promises"
import path from "path"

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads")

// Compatibility stub — not used directly in routes
export const cloudinary = {}

export async function uploadToCloudinary(
  data: string | Buffer,
  options: { folder: string; public_id?: string; resource_type?: "image" | "raw" | "video" | "auto" }
) {
  const dir = path.join(UPLOAD_DIR, options.folder)
  await mkdir(dir, { recursive: true })

  const id = options.public_id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  const ext = options.resource_type === "raw" ? "svg" : "png"
  const filename = `${id}.${ext}`
  const filepath = path.join(dir, filename)

  let buffer: Buffer
  if (Buffer.isBuffer(data)) {
    buffer = data
  } else {
    buffer = Buffer.from(data.replace(/^data:[^;]+;base64,/, ""), "base64")
  }

  await writeFile(filepath, buffer)

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  const secure_url = `${baseUrl}/uploads/${options.folder}/${filename}`

  return { secure_url, public_id: `${options.folder}/${id}` }
}

export async function deleteFromCloudinary(_publicId: string) {
  return { result: "ok" }
}
