import { useCallback, useState } from 'react'
import { LogOut } from 'lucide-react'
import { NavLink } from 'react-router'
import { useAppContext } from '@/app-context'
import BrandLogo from '@/components/brand-logo'
import { NAVIGATION } from '@/constants/navigation'
import { cn } from '@/utils/classname'
import { errorMessage } from '@/utils/error'

const ROLE_LABELS = { owner: 'Owner', admin: 'Admin' } as const

const initialsOf = (email: string | null) => (email ?? '?').slice(0, 2).toUpperCase()

interface SidebarContentProps {
  testPrefix: string
  onNavigate?: () => void
}

export const SidebarContent = ({ testPrefix, onNavigate }: SidebarContentProps) => {
  const { user, handleSignOut } = useAppContext()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const logout = useCallback(async () => {
    setBusy(true)
    setError('')
    try {
      await handleSignOut()
      onNavigate?.()
    } catch (error) {
      setError(errorMessage(error))
    } finally {
      setBusy(false)
    }
  }, [handleSignOut, onNavigate])

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col" data-testid={`${testPrefix}-root`}>
      <div className="px-4 pt-5 pb-4">
        <BrandLogo className="w-37.5" />
      </div>

      <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-2" aria-label="Menu utama">
        {NAVIGATION.map(group => (
          <div key={group.key} className="grid gap-1">
            {group.label && <p className="px-2.5 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">{group.label}</p>}
            {group.items.map(item => (
              <NavLink
                key={item.key}
                to={item.to}
                end={item.end}
                onClick={() => onNavigate?.()}
                className={({ isActive }) => cn('flex min-h-11 items-center gap-2.5 rounded-md px-2.5 text-[13px] font-medium whitespace-nowrap transition-colors hover:bg-secondary/70', isActive && 'bg-secondary')}
              >
                <item.icon className="size-4 shrink-0" aria-hidden="true" />
                <span className="flex-1">{item.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="border-t px-3 py-3">
        <div className="flex items-center gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold" aria-hidden="true">{initialsOf(user?.email ?? null)}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold" title={user?.email ?? undefined}>{user?.email ?? 'Admin'}</p>
            <p className="text-xs text-muted-foreground">{user ? ROLE_LABELS[user.role] : ''}</p>
          </div>
          <button
            type="button"
            onClick={() => void logout()}
            disabled={busy}
            className="flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-50"
            aria-label="Keluar"
          >
            <LogOut className="size-4" />
          </button>
        </div>
        {error && <p role="alert" className="mt-2 text-xs text-destructive">{error}</p>}
      </div>
    </div>
  )
}

const AdminSidebar = () => (
  <aside className="sticky top-0 hidden h-svh w-52 shrink-0 flex-col border-r bg-sidebar lg:flex">
    <SidebarContent testPrefix="sidebar" />
  </aside>
)

export default AdminSidebar
