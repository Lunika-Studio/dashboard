import { useEffect, useState } from 'react'
import { Progress } from '@/components/ui/progress'

// Progres perkiraan: naik cepat lalu melambat, berhenti di 90 sampai halaman siap.
const PageLoading = () => {
  const [value, setValue] = useState(10)
  useEffect(() => {
    const timer = window.setInterval(() => setValue(current => current + (90 - current) * 0.12), 200)
    return () => window.clearInterval(timer)
  }, [])
  return <div className="flex min-h-dvh items-center justify-center p-6">
    <Progress className="max-w-xs" value={value} aria-label="Memuat" />
  </div>
}

export default PageLoading
