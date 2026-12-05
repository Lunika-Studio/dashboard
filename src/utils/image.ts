/** Sisi terpanjang foto produk setelah dikecilkan; cukup tajam untuk layar ponsel dan desktop. */
export const MAX_PHOTO_SIDE = 1600
const WEBP_QUALITY = 0.82

const toWebp = (canvas: HTMLCanvasElement) => new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/webp', WEBP_QUALITY))

/**
 * Mengecilkan dan mengubah foto ke WebP di browser sebelum diunggah, supaya halaman toko ringan.
 * Orientasi EXIF diterapkan. Bila gagal, atau hasilnya tidak lebih kecil, file asli yang dipakai.
 */
export const compressImage = async (file: File): Promise<File> => {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
    const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    const context = canvas.getContext('2d')
    if (!context) return file
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    const blob = await toWebp(canvas)
    // Browser yang tidak bisa menulis WebP mengembalikan format lain; pakai file asli saja.
    if (!blob || blob.type !== 'image/webp') return file
    if (scale === 1 && blob.size >= file.size) return file
    return new File([blob], `${file.name.replace(/\.[^.]+$/, '')}.webp`, { type: 'image/webp' })
  } catch {
    return file
  }
}
