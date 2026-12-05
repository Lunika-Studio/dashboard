import DeleteDialog from './delete-dialog'
import FilamentList from './filament-list'
import FormDialog from './form-dialog'

const PageContent = () => {
  return <div className="grid gap-4">
    <section className="rounded-lg border bg-card">
      <FilamentList />
    </section>
    <FormDialog />
    <DeleteDialog />
  </div>
}

export default PageContent
