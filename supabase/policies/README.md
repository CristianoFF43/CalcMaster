# RLS Policies

Todas as tabelas do schema `public` estão com `RLS ENABLE`.

Políticas principais:
- `profiles_own`, `progress_own`, `sr_own`, `xp_own`: acesso por `auth.uid()`.
- `modules_read`, `lessons_read`, `exercises_read`: leitura publicada e condicionada a `is_free=true` ou entitlement ativo.
- `entitlements_own`: leitura por `auth.email()`.
- `audit_admin_only`: leitura/escrita apenas para role `admin` em `user_roles`.

As definições SQL vivem em:
- `supabase/migrations/202603190001_init.sql`
