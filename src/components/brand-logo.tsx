import { cn } from '@/utils/classname'

const BrandLogo = ({ className }: { className?: string }) => (
  <img src="/brand/lunika-horizontal-header.png" alt="Lunika Studio" width={1420} height={430} className={cn('h-auto', className)} />
)

export default BrandLogo
