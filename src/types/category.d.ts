export interface Category {
  id: string
  name: string
  slug: string
  productCount: number
  createdAt: string
}
export interface CategoryList { categories: Category[] }
export interface CategoryInput { name?: string; slug?: string }
