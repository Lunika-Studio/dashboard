import { useState } from 'react'
import type { OrderItem } from '@/types/order'
import ClickerViewer from './clicker/viewer'
import NameViewer from './name/viewer'
import type { ViewerStatus } from './clicker/viewer'

const FALLBACK = '#cccccc'

const colorOf = (item: OrderItem, label: string) => item.options.find(option => option.label === label)?.color ?? FALLBACK

const Overlay = ({ status }: { status: ViewerStatus }) => {
  if (status === 'ready') return null
  const text = status === 'error' ? 'Pratinjau 3D tidak bisa ditampilkan di perangkat ini.' : 'Memuat pratinjau 3D…'
  return <p role={status === 'error' ? 'alert' : 'status'} className="absolute inset-0 grid place-items-center px-4 text-center text-sm text-muted-foreground">{text}</p>
}

const ItemPreview = ({ item }: { item: OrderItem }) => {
  const [status, setStatus] = useState<ViewerStatus>('loading')
  const customization = item.customization
  // Character Keychain belum punya pratinjau 3D di dashboard; admin memakai foto desain dan daftar opsi di item.
  if (!customization || customization.kind === 'character') return null
  return (
    <div className="relative mt-3 h-72 overflow-hidden rounded-md border bg-secondary/40">
      {customization.kind === 'clicker' && (
        <ClickerViewer
          text={customization.text}
          keyColor={colorOf(item, 'Warna keycap')}
          housingColor={colorOf(item, 'Warna rumah')}
          letterColor={colorOf(item, 'Warna huruf')}
          onStatus={setStatus}
        />
      )}
      {customization.kind === 'name' && (
        <NameViewer
          text={customization.text}
          fontKey={customization.fontKey}
          bodyColor={colorOf(item, 'Warna badan')}
          fontColor={colorOf(item, 'Warna font dan gantungan')}
          onStatus={setStatus}
        />
      )}
      <Overlay status={status} />
    </div>
  )
}

export default ItemPreview
