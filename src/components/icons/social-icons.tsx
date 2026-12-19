import type { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export function GoogleIcon({ className, ...props }: ComponentProps<'svg'>) {
  return (
    <svg
      data-slot="google-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={twMerge('size-5 shrink-0', className)}
      {...props}
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.07 5.07 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.29-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  )
}

export function FacebookIcon({ className, ...props }: ComponentProps<'svg'>) {
  return (
    <svg
      data-slot="facebook-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={twMerge('size-5 shrink-0', className)}
      {...props}
    >
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M16.67 15.47 17.2 12h-3.34V9.75c0-.95.47-1.88 1.96-1.88h1.52V4.92s-1.38-.24-2.7-.24c-2.75 0-4.55 1.67-4.55 4.7V12H7.27v3.47h2.82V24h3.77v-8.53h2.81Z"
      />
    </svg>
  )
}
