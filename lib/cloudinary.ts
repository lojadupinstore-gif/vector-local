import { v2 as cloudinary } from "cloudinary"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

export { cloudinary }

export async function uploadToCloudinary(
  data: string | Buffer,
  options: { folder: string; public_id?: string; resource_type?: "image" | "raw" | "video" | "auto" }
) {
  const base64 = Buffer.isBuffer(data) ? data.toString("base64") : data
  const mimePrefix = options.resource_type === "raw" ? "data:image/svg+xml;base64," : "data:image/png;base64,"
  const dataUrl = base64.startsWith("data:") ? base64 : `${mimePrefix}${base64}`

  return cloudinary.uploader.upload(dataUrl, {
    folder: options.folder,
    public_id: options.public_id,
    resource_type: options.resource_type ?? "auto",
  })
}

export async function deleteFromCloudinary(publicId: string) {
  return cloudinary.uploader.destroy(publicId)
}
