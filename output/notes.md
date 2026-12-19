# Prompt

a partir da base inicial definida para o projeto gere a pagina de login mostrada em @input/login.png usando o prompt em @input/prompt.md 

Criado usando:

Opencode
DeepSeek V4.1 Flash 1214 Free / low

Direto no modo build, sem planejamento inicial

Página de login com login.png
Context
74.303 tokens
37% used

## O que foi feito

- Setup
- Tailwind CSS v4 com @tailwindcss/vite
- Tema em src/index.css com @theme inline e tokens semânticos (surface, primary, secondary, accent, foreground, border, input, ring, etc.)
- Fonte Plus Jakarta Sans adicionada via Google Fonts
- Dependências instaladas: tailwindcss, @tailwindcss/vite, tailwind-variants, tailwind-merge, @base-ui/react, lucide-react
- Componentes criados
- src/components/ui/button.tsx — Button com tv() e variantes primary, secondary, ghost, destructive
- src/components/ui/input.tsx — Input usando @base-ui/react/input
- src/components/ui/label.tsx — Label usando @base-ui/react/field
- src/components/ui/divider.tsx — Divider com Separator do Base UI
- src/components/icons/social-icons.tsx — ícones do Google e Facebook
- src/components/login/login-form.tsx — formulário completo validando via Form/Field.Root do Base UI
- src/pages/login-page.tsx — layout da página com título, texto, formulário e footer
- src/App.tsx — renderiza LoginPage

## Detalhes do design reproduzidos

- Título “Welcome Back 👋” com emoji e peso bold
- Texto de boas-vindas com quebra de linha igual à referência
- Campos Email e Password com fundo #F7FBFF, borda suave e placeholders
- Link “Forgot Password?” alinhado à direita
- Botão “Sign in” escuro #162D3A
- Divisor “Or” com linhas
- Botões sociais com ícones e fundo #F3F9FA
- Footer “Don't you have an account? Sign up” fixado ao final da tela

## Validação
- npm run build passou sem erros
- npm run lint passou com apenas um aviso do Fast Refresh sobre a exportação de buttonVariants (padrão do template solicitado)

## Para rodar:
npm run dev
