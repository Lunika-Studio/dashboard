export interface ProductPhoto { id: string; url: string; alt: string; sortOrder: number }
export interface ProductCustomization { pricePerExtraCharacter: number }
export interface Product {
  id: string
  name: string
  slug: string
  categoryId: string | null
  categoryName: string | null
  seoTitle: string
  description: string
  material: string
  dimensions: string
  productionDays: number
  price: number | null
  weightGram: number | null
  trackStock: boolean
  hasCustomization: boolean
  customization: ProductCustomization | null
  active: boolean
  featured: boolean
  photos: ProductPhoto[]
  createdAt: string
  updatedAt: string
}
export interface ProductList { products: Product[] }
/** Isi form; `slug` dan foto diurus terpisah. */
export interface ProductInput {
  name: string
  categoryId: string | null
  seoTitle: string
  description: string
  material: string
  dimensions: string
  productionDays: number
  price: number | null
  weightGram: number | null
  trackStock: boolean
  hasCustomization: boolean
  customization: ProductCustomization | null
  active: boolean
  featured: boolean
}
export interface PhotoUploadTarget { path: string; token: string }
