import { Separator } from '@base-ui/react/separator'
import type { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export interface DividerProps extends ComponentProps<'div'> {
  label?: string
}

export function Divider({ label, className, ...props }: DividerProps) {
  return (
    <div
      data-slot="divider"
      className={twMerge('flex w-full items-center gap-3.5', className)}
      {...props}
    >
      <Separator data-slot="divider-line" className="h-px flex-1 bg-border" />
      {label ? (
        <>
          <span data-slot="divider-label" className="text-sm leading-5 text-foreground-soft">
            {label}
          </span>
          <Separator data-slot="divider-line" className="h-px flex-1 bg-border" />
        </>
      ) : null}
    </div>
  )
}
