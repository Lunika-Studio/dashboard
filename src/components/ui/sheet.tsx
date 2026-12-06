import * as React from 'react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { cn } from '@/utils/classname'

const Sheet = (props: React.ComponentProps<typeof DialogPrimitive.Root>) => <DialogPrimitive.Root data-slot="sheet" {...props} />

const SheetClose = (props: React.ComponentProps<typeof DialogPrimitive.Close>) => <DialogPrimitive.Close data-slot="sheet-close" {...props} />

const SheetContent = ({ className, children, ...props }: React.ComponentProps<typeof DialogPrimitive.Content>) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay data-slot="sheet-overlay" className="fixed inset-0 z-50 bg-[#36291f]/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
    <DialogPrimitive.Content
      data-slot="sheet-content"
      className={cn('fixed inset-y-0 left-0 z-50 flex h-full w-[min(18rem,85vw)] flex-col border-r bg-sidebar shadow-lg data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left data-[state=open]:animate-in data-[state=open]:slide-in-from-left', className)}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
)

const SheetTitle = (props: React.ComponentProps<typeof DialogPrimitive.Title>) => <DialogPrimitive.Title data-slot="sheet-title" {...props} />

const SheetDescription = (props: React.ComponentProps<typeof DialogPrimitive.Description>) => <DialogPrimitive.Description data-slot="sheet-description" {...props} />

export { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle }
