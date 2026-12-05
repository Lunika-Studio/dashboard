import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Outlet } from 'react-router'
import BrandLogo from '@/components/brand-logo'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import AdminSidebar, { SidebarContent } from './admin-sidebar'

const AdminLayout = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground lg:flex-row">
      <a href="#konten" className="absolute -top-24 z-50 bg-card p-3 focus:top-3">Lewati ke konten</a>
      <AdminSidebar />

      <header className="sticky top-0 z-40 flex h-14 items-center justify-center border-b bg-sidebar px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="absolute left-2 flex size-11 items-center justify-center rounded-md hover:bg-secondary"
          aria-label="Buka menu"
          aria-expanded={isDrawerOpen}
        >
          <Menu className="size-5" />
        </button>
        <BrandLogo className="w-32" />
      </header>

      <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <SheetContent aria-describedby="admin-drawer-description">
          <SheetTitle className="sr-only">Menu admin</SheetTitle>
          <SheetDescription id="admin-drawer-description" className="sr-only">Navigasi utama dashboard admin.</SheetDescription>
          <SheetClose className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-md hover:bg-secondary" aria-label="Tutup menu">
            <X className="size-4" />
          </SheetClose>
          <SidebarContent testPrefix="drawer" onNavigate={() => setIsDrawerOpen(false)} />
        </SheetContent>
      </Sheet>

      <main id="konten" tabIndex={-1} className="min-w-0 flex-1 p-4 outline-none lg:p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
