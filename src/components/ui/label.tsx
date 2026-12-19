import { Field } from '@base-ui/react/field'
import type { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

const labelBase =
  'text-sm leading-5 font-medium text-foreground select-none data-[disabled]:opacity-60'

export interface LabelProps extends ComponentProps<typeof Field.Label> {}

export function Label({ className, ...props }: LabelProps) {
  return (
    <Field.Label
      data-slot="label"
      className={
        typeof className === 'function'
          ? (state) => twMerge(labelBase, className(state))
          : twMerge(labelBase, className)
      }
      {...props}
    />
  )
}
