import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppContextProvider from './app-context'
import Router from './router'
import { Toaster } from '@/components/ui/sonner'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode><AppContextProvider><Router /><Toaster position="bottom-right" /></AppContextProvider></StrictMode>,
)
