# CalcMaster MVP

Plataforma web gamificada de cálculo mental com Trachtenberg + Matemática Védica.

## Stack
- Frontend: React + TypeScript + Vite
- UI: Tailwind CSS + componentes no estilo shadcn/ui (`src/components/ui`)
- Animações: Framer Motion
- Backend: Supabase Edge Functions (Deno)
- Banco/Auth: Supabase externo com Magic Link

## Setup local
1. Copie `.env.example` para `.env`.
2. Preencha:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Instale dependências: `npm install`
4. Rode: `npm run dev`

## Build
```bash
npm run build
```

## Supabase

### Migration
Arquivo:
- `supabase/migrations/202603190001_init.sql`

Contém:
- 12 tabelas do MVP
- índices
- RLS habilitado em todas as tabelas
- policies de acesso free/premium/admin
- seed inicial de conquistas

### Edge Functions
- `webhook-payment`: valida assinatura HMAC, idempotência e entitlement/plan.
- `send-magic-link`: reenvio de Magic Link para admin.
- `admin-metrics`: KPIs base do painel.
- `admin-user-plan`: alteração manual de plano.

Secrets esperados no Supabase:
- `SUPABASE_SERVICE_ROLE_KEY`
- `CAKTO_WEBHOOK_SECRET`
- `HOTMART_WEBHOOK_SECRET`
- `KIWIFY_WEBHOOK_SECRET`
- `RESEND_API_KEY`
- `APP_BASE_URL`

## Rotas principais
- `/auth/login`
- `/auth/callback`
- `/onboarding`
- `/dashboard`
- `/skill-tree`
- `/lesson/:lessonId`
- `/challenge`
- `/review`
- `/achievements`
- `/profile`
- `/paywall`
- `/admin`

## Segurança
- Sem senha: autenticação exclusiva por Magic Link.
- Service Role Key usada apenas em Edge Functions.
- Políticas RLS aplicadas em produção.
