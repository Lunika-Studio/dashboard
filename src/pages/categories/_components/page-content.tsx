import CategoryList from './category-list'
import DeleteDialog from './delete-dialog'
import FormDialog from './form-dialog'

const PageContent = () => {
  return <div className="grid gap-4">
    <section className="rounded-lg border bg-card">
      <CategoryList />
    </section>
    <FormDialog />
    <DeleteDialog />
  </div>
}

export default PageContent
