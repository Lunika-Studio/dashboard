import * as React from 'react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { cn } from '@/utils/classname'

const Dialog = (props: React.ComponentProps<typeof DialogPrimitive.Root>) => <DialogPrimitive.Root data-slot="dialog" {...props} />

const DialogContent = ({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Content>) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay data-slot="dialog-overlay" className="fixed inset-0 z-50 bg-[#36291f]/50" />
    <DialogPrimitive.Content
      data-slot="dialog-content"
      className={cn('fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-lg bg-card p-6 shadow-lg', className)}
      {...props}
    />
  </DialogPrimitive.Portal>
)

const DialogTitle = ({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) => (
  <DialogPrimitive.Title data-slot="dialog-title" className={cn('text-lg leading-snug font-bold', className)} {...props} />
)

const DialogDescription = ({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) => (
  <DialogPrimitive.Description data-slot="dialog-description" className={cn('wrap-anywhere text-muted-foreground', className)} {...props} />
)

const DialogFooter = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div data-slot="dialog-footer" className={cn('mt-2 flex flex-wrap justify-end gap-3', className)} {...props} />
)

export { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle }
