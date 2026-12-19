import { LoginForm } from '../components/login/login-form'

export function LoginPage() {
  return (
    <main
      data-slot="login-page"
      className="flex min-h-svh w-full justify-center bg-surface"
    >
      <div
        data-slot="login-container"
        className="flex min-h-svh w-full max-w-[375px] flex-col px-3 pt-1 pb-2.5"
      >
        <header data-slot="login-header" className="flex flex-col">
          <h1 className="text-[30px] leading-[1.25] font-bold tracking-[-0.02em] text-foreground">
            Welcome Back <span aria-hidden="true">👋</span>
          </h1>
          <p className="mt-[22px] text-base leading-7 text-foreground-subtle">
            Today is a new day. It&apos;s your day. You shape it. Sign in to start managing
            your projects.
          </p>
        </header>

        <div className="mt-9">
          <LoginForm />
        </div>

        <footer
          data-slot="login-footer"
          className="mt-auto flex flex-wrap items-center justify-center gap-x-1.5 pt-11 text-[15px] leading-6 text-foreground-subtle"
        >
          <span>Don&apos;t you have an account?</span>
          <a
            data-slot="sign-up-link"
            href="/sign-up"
            className="rounded-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Sign up
          </a>
        </footer>
      </div>
    </main>
  )
}
