import type { ReactNode } from 'react'

interface AdminPageHeaderProps {
  title: string
  description?: string
  actions?: ReactNode
}

const AdminPageHeader = ({ title, description, actions }: AdminPageHeaderProps) => (
  <section className="sticky top-14 z-30 -mx-4 -mt-4 flex flex-wrap items-center justify-between gap-3 border-b bg-card px-4 py-4 lg:top-0 lg:-mx-6 lg:-mt-6 lg:px-6">
    <div className="min-w-0">
      <h1 className="text-xl leading-tight font-extrabold tracking-tight lg:text-2xl">{title}</h1>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    </div>
    {actions}
  </section>
)

export default AdminPageHeader
