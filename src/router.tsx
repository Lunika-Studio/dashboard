import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import AuthLayout from '@/components/layout/auth-layout'
import { ROUTES } from '@/constants/url'

const PageLogin = lazy(() => import('@/pages/login'))
const PageHome = lazy(() => import('@/pages/home'))
const PageAdminUsers = lazy(() => import('@/pages/admin/users'))
const PageSetPassword = lazy(() => import('@/pages/set-password'))
const Page404 = lazy(() => import('@/pages/404'))

const Router = () => (
  <BrowserRouter>
    <Suspense fallback={<p className="p-6" role="status">Memuat dashboard…</p>}>
      <Routes>
        <Route path={ROUTES.LOGIN} element={<PageLogin />} />
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.HOME} element={<PageHome />} />
          <Route path={ROUTES.ADMIN_USERS} element={<PageAdminUsers />} />
          <Route path={ROUTES.SET_PASSWORD} element={<PageSetPassword />} />
        </Route>
        <Route path="*" element={<Page404 />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
)
export default Router
