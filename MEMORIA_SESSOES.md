# Memória de Sessões — CalcMaster

Este arquivo registra o progresso do projeto por sessão para continuidade rápida.

## Estado Atual do Projeto
- MVP web funcional em React + TypeScript + Vite.
- UI premium dark mode implementada (Tailwind + componentes customizados).
- Autenticação com Supabase Auth (Magic Link) integrada no frontend.
- Banco e segurança com migration inicial e RLS configurados.
- Edge Functions criadas para webhook de pagamento, magic link admin e endpoints admin.
- Deploy em produção realizado na Vercel com sucesso.

## Infra e Deploy (confirmado)
- Repositório GitHub: `https://github.com/CristianoFF43/CalcMaster`
- Produção Vercel: `https://calc-master-xi.vercel.app`
- Rewrite SPA configurado em `vercel.json`.
- Variáveis frontend na Vercel já conferidas:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
- Supabase Auth (Site URL/Redirect URL) conferido.

## Sessão 2026-03-20
### Entregas concluídas
- Estrutura completa do app criada do zero.
- Rotas principais implementadas:
  - `/auth/login`, `/auth/callback`, `/onboarding`, `/dashboard`, `/skill-tree`,
    `/lesson/:lessonId`, `/challenge`, `/review`, `/achievements`, `/profile`, `/paywall`, `/admin`.
- Componentes de gamificação e animações:
  - XP bar animada, streak badge animado, skill tree estilo constelação,
    feedback de acerto/erro, modal de conquista e overlay de level up.
- Lógica utilitária implementada:
  - XP/níveis/streak em `src/lib/gamification.ts`
  - SM-2 adaptado em `src/lib/spaced-rep.ts`
- Supabase backend no repositório:
  - Migration inicial com tabelas/RLS/seeds.
  - Functions:
    - `webhook-payment`
    - `send-magic-link`
    - `admin-metrics`
    - `admin-user-plan`
- Build e lint validados localmente.
- Fluxo GitHub resolvido (remote corrigido, rebase concluído, push realizado).
- Deploy Vercel validado como `Ready`.

### Pendências recomendadas (próximas sessões)
- Conectar CRUD real do admin com Supabase (módulos, lições, exercícios, conquistas).
- Remover placeholders locais de métricas e progresso.
- Implementar testes unitários/integração/E2E conforme SPECS.
- Implementar validação forte de autorização admin nas Edge Functions.
- Ajustar code splitting para reduzir bundle principal.

## Template para próximas sessões
Copiar o bloco abaixo ao final deste arquivo a cada nova sessão:

```md
## Sessão YYYY-MM-DD
### Objetivo da sessão
- ...

### Entregas concluídas
- ...

### Decisões técnicas
- ...

### Bloqueios / riscos
- ...

### Próximos passos
- ...
```
