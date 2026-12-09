import type { ImagePayload } from '../types'

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024
const MAX_SIDE = 1600
const TARGET_BYTES = 3 * 1024 * 1024 // stay safely under the server's 4 MB limit

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read this image.'))
    }
    img.src = url
  })
}

function toBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not compress image.'))), 'image/jpeg', quality),
  )
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '')
    reader.onerror = () => reject(new Error('Could not read image.'))
    reader.readAsDataURL(blob)
  })
}

/** Validates, resizes and compresses a screenshot. Returns base64 JPEG + a preview URL. */
export async function prepareImage(file: File): Promise<{ payload: ImagePayload; previewUrl: string }> {
  if (!['image/png', 'image/jpeg'].includes(file.type)) throw new Error('Please choose a PNG or JPG image.')
  if (file.size > MAX_UPLOAD_BYTES) throw new Error('Image is larger than 4 MB. Please choose a smaller one.')

  const img = await loadImage(file)
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Could not process image.')
  ctx.fillStyle = '#fff' // PNG transparency -> white
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

  let quality = 0.85
  let blob = await toBlob(canvas, quality)
  while (blob.size > TARGET_BYTES && quality > 0.4) {
    quality -= 0.15
    blob = await toBlob(canvas, quality)
  }
  if (blob.size > TARGET_BYTES) throw new Error('Image is too large even after compressing.')

  return {
    payload: { mimeType: 'image/jpeg', data: await blobToBase64(blob) },
    previewUrl: URL.createObjectURL(blob),
  }
}
