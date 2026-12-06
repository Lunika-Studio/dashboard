import { Button } from '@/components/ui/button'
import { usePageContext } from '../_context'
import PhotoManager from './photo-manager'
import ProductForm from './product-form'

const PageContent = () => {
  const { product, isNew, isLoading, error, refetch } = usePageContext()
  if (isLoading && !product && !isNew) return <p className="p-5" role="status">Memuat produk…</p>
  if (error) return <div className="rounded-lg border bg-card p-5">
    <p role="alert" className="wrap-anywhere text-destructive">{error}</p>
    <Button className="mt-4 h-11" variant="outline" onClick={() => void refetch()}>Coba lagi</Button>
  </div>
  return <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
    <ProductForm key={product?.id ?? 'new'} />
    <PhotoManager />
  </div>
}

export default PageContent
