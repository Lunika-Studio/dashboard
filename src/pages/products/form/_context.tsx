import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router'
import { toast } from 'sonner'
import { useAppContext } from '@/app-context'
import { ROUTES } from '@/constants/url'
import type { Category } from '@/types/category'
import type { Product, ProductInput } from '@/types/product'
import { getCategories } from '@/services/category'
import { createProduct, deletePhoto, getProduct, MAX_PHOTO_BYTES, PHOTO_TYPES, reorderPhotos, updatePhotoAlt, updateProduct, uploadPhoto } from '@/services/product'
import { errorMessage } from '@/utils/error'
import { compressImage } from '@/utils/image'

export const MAX_PHOTOS = 10

interface ProductFormContextValue {
  product: Product | null
  categories: Category[]
  isNew: boolean
  isLoading: boolean
  error: string
  refetch: () => Promise<void>
  saving: boolean
  save: (input: ProductInput) => Promise<void>
  photoBusy: boolean
  addPhotos: (files: File[]) => Promise<void>
  movePhoto: (photoId: string, direction: -1 | 1) => Promise<void>
  removePhoto: (photoId: string) => Promise<void>
  saveAlt: (photoId: string, alt: string) => Promise<void>
}

const PageContext = createContext<ProductFormContextValue | null>(null)

const PageContextProvider = ({ children }: { children: ReactNode }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { session } = useAppContext()
  const token = session?.access_token
  const isNew = !id
  const [product, setProduct] = useState<Product | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [photoBusy, setPhotoBusy] = useState(false)

  const handleFetch = useCallback(async (signal?: AbortSignal) => {
    if (!token) return
    setIsLoading(true)
    setError('')
    try {
      const [{ data: categoryList }, loaded] = await Promise.all([getCategories(token, signal), id ? getProduct(token, id, signal) : Promise.resolve(null)])
      setCategories(categoryList.categories)
      setProduct(loaded?.data ?? null)
    } catch (error) {
      if (!signal?.aborted) setError(errorMessage(error))
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [token, id])

  useEffect(() => {
    const controller = new AbortController()
    void handleFetch(controller.signal)
    return () => controller.abort()
  }, [handleFetch])

  const refetch = useCallback(() => handleFetch(), [handleFetch])

  const save = useCallback(async (input: ProductInput) => {
    if (!token || saving) return
    setSaving(true)
    try {
      if (!id) {
        const { data } = await createProduct(token, input)
        toast.success(`Produk “${data.name}” dibuat sebagai draf. Tambahkan foto lalu tayangkan.`)
        navigate(ROUTES.PRODUCT(data.id), { replace: true })
      } else {
        const { data } = await updateProduct(token, id, input)
        setProduct(data)
        toast.success(`Produk “${data.name}” disimpan.`)
      }
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setSaving(false)
    }
  }, [token, id, saving, navigate])

  const reloadProduct = useCallback(async () => {
    if (!token || !id) return
    const { data } = await getProduct(token, id)
    setProduct(data)
  }, [token, id])

  const addPhotos = useCallback(async (files: File[]) => {
    if (!token || !id || photoBusy || !product) return
    const room = MAX_PHOTOS - product.photos.length
    if (files.length > room) toast.error(room > 0 ? `Hanya ${room} foto lagi yang muat; sisanya dilewati.` : `Maksimal ${MAX_PHOTOS} foto per produk.`)
    setPhotoBusy(true)
    let added = 0
    try {
      for (const file of files.slice(0, Math.max(room, 0))) {
        if (!(PHOTO_TYPES as readonly string[]).includes(file.type)) { toast.error(`“${file.name}” dilewati: pakai foto WebP, PNG, atau JPEG.`); continue }
        if (file.size > MAX_PHOTO_BYTES) { toast.error(`“${file.name}” dilewati: ukuran maksimal 20 MB.`); continue }
        try {
          await uploadPhoto(token, id, await compressImage(file))
          added += 1
        } catch (error) {
          toast.error(errorMessage(error))
        }
      }
      await reloadProduct()
      if (added > 0) toast.success(added === 1 ? 'Foto ditambahkan.' : `${added} foto ditambahkan.`)
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setPhotoBusy(false)
    }
  }, [token, id, photoBusy, product, reloadProduct])

  const movePhoto = useCallback(async (photoId: string, direction: -1 | 1) => {
    if (!token || !id || !product || photoBusy) return
    const ids = product.photos.map(photo => photo.id)
    const from = ids.indexOf(photoId)
    const to = from + direction
    if (from < 0 || to < 0 || to >= ids.length) return
    ;[ids[from], ids[to]] = [ids[to], ids[from]]
    setPhotoBusy(true)
    try {
      const { data } = await reorderPhotos(token, id, ids)
      setProduct(data)
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setPhotoBusy(false)
    }
  }, [token, id, product, photoBusy])

  const removePhoto = useCallback(async (photoId: string) => {
    if (!token || !id || photoBusy) return
    setPhotoBusy(true)
    try {
      await deletePhoto(token, id, photoId)
      await reloadProduct()
      toast.success('Foto dihapus.')
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setPhotoBusy(false)
    }
  }, [token, id, photoBusy, reloadProduct])

  const saveAlt = useCallback(async (photoId: string, alt: string) => {
    if (!token || !id) return
    try {
      const { data } = await updatePhotoAlt(token, id, photoId, alt)
      setProduct(data)
    } catch (error) {
      toast.error(errorMessage(error))
    }
  }, [token, id])

  return <PageContext.Provider value={{ product, categories, isNew, isLoading, error, refetch, saving, save, photoBusy, addPhotos, movePhoto, removePhoto, saveAlt }}>{children}</PageContext.Provider>
}

export const usePageContext = () => {
  const context = useContext(PageContext)
  if (!context) throw new Error('usePageContext requires the product form provider')
  return context
}

export default PageContextProvider
