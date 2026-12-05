export interface Filament {
  id: string
  name: string
  colorHex: string
  material: string
  active: boolean
  createdAt: string
}
export interface FilamentList { filaments: Filament[] }
export interface FilamentInput { name?: string; colorHex?: string; material?: string; active?: boolean }
