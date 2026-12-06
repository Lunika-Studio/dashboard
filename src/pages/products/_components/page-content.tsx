import DeleteDialog from './delete-dialog'
import ProductList from './product-list'

const PageContent = () => {
  return <div className="grid gap-4">
    <section className="rounded-lg border bg-card">
      <ProductList />
    </section>
    <DeleteDialog />
  </div>
}

export default PageContent
