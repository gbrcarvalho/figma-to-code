import { Input as BaseInput } from '@base-ui/react/input'
import type { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export interface InputProps extends Omit<ComponentProps<'input'>, 'className'> {
  className?: string
}

export function Input({ className, ...props }: InputProps) {
  return (
    <BaseInput
      data-slot="input"
      className={twMerge(
        [
          'h-[45px] w-full rounded-field border border-input bg-surface-subtle px-3.5 text-[15px] text-foreground',
          'placeholder:text-muted-foreground transition-[border-color,box-shadow]',
          'focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25',
          'data-[invalid]:border-destructive data-[invalid]:ring-2 data-[invalid]:ring-destructive/20',
          'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60',
        ],
        className,
      )}
      {...props}
    />
  )
}
