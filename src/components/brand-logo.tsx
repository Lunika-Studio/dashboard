import { cn } from '@/utils/classname'

const BrandLogo = ({ className }: { className?: string }) => (
  <img src="/brand/lunika-horizontal-header.png" alt="Lunika Studio" width={2170} height={725} className={cn('h-auto', className)} />
)

export default BrandLogo
