import { Field } from '@base-ui/react/field'
import { Form } from '@base-ui/react/form'
import { FacebookIcon, GoogleIcon } from '../icons/social-icons'
import { Button } from '../ui/button'
import { Divider } from '../ui/divider'
import { Input } from '../ui/input'
import { Label } from '../ui/label'

interface LoginFormValues {
  email: string
  password: string
}

function handleSubmit(values: LoginFormValues) {
  // Ponto de integração com a autenticação.
  void values
}

export function LoginForm() {
  return (
    <div data-slot="login-form" className="flex flex-col">
      <Form
        data-slot="form"
        className="flex flex-col"
        onFormSubmit={handleSubmit}
        noValidate={false}
      >
        <Field.Root name="email" className="flex flex-col gap-1">
          <Label>Email</Label>
          <Input
            type="email"
            name="email"
            placeholder="Example@email.com"
            autoComplete="email"
            required
          />
        </Field.Root>

        <Field.Root name="password" className="mt-[13px] flex flex-col gap-1">
          <Label>Password</Label>
          <Input
            type="password"
            name="password"
            placeholder="At least 8 characters"
            autoComplete="current-password"
            minLength={8}
            required
          />
        </Field.Root>

        <a
          data-slot="forgot-password-link"
          href="/forgot-password"
          className="mt-4 self-end rounded-sm text-sm leading-5 font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          Forgot Password?
        </a>

        <Button type="submit" size="lg" className="mt-[18px] w-full">
          Sign in
        </Button>
      </Form>

      <Divider label="Or" className="mt-[45px]" />

      <div data-slot="social-login" className="mt-7 flex flex-col gap-[15px]">
        <Button
          type="button"
          variant="secondary"
          size="lg"
          className="h-[45px] w-full gap-3 text-[15px]"
        >
          <GoogleIcon />
          Sign in with Google
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="lg"
          className="h-[45px] w-full gap-3 text-[15px]"
        >
          <FacebookIcon />
          Sign in with Facebook
        </Button>
      </div>
    </div>
  )
}
