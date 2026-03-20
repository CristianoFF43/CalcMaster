create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  email text,
  plan text not null default 'free' check (plan in ('free', 'premium')),
  xp_total int not null default 0,
  level int not null default 1,
  streak_current int not null default 0,
  streak_max int not null default 0,
  streak_freeze_count int not null default 0,
  last_activity_date date,
  onboarding_done boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.user_roles (
  user_id uuid references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'admin')),
  primary key (user_id, role)
);

create table if not exists public.entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  email text not null,
  provider text not null check (provider in ('cakto', 'hotmart', 'kiwify', 'ticto', 'stripe')),
  external_order_id text not null,
  plan_id text,
  status text not null default 'active' check (status in ('active', 'inactive', 'refunded', 'chargeback', 'expired')),
  starts_at timestamptz default now(),
  ends_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(provider, external_order_id)
);

create index if not exists idx_entitlements_email_status on public.entitlements(email, status);

create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  phase int not null check (phase between 1 and 4),
  order_index int not null,
  system text not null check (system in ('trachtenberg', 'vedic', 'mixed')),
  multiplier text,
  is_free boolean default false,
  is_published boolean default false,
  xp_reward int default 50,
  icon_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_modules_phase_order on public.modules(phase, order_index);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid references public.modules(id) on delete cascade,
  title text not null,
  stage int not null check (stage between 1 and 5),
  order_index int not null,
  estimated_min int default 5,
  xp_reward int default 20,
  is_published boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references public.lessons(id) on delete cascade,
  type text not null check (type in ('step_by_step','fill_step','full_answer','technique_pick','speed')),
  question_data jsonb not null,
  difficulty int default 1 check (difficulty between 1 and 5),
  order_index int not null,
  created_at timestamptz default now()
);

create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  module_id uuid references public.modules(id),
  lesson_id uuid references public.lessons(id),
  status text not null default 'locked' check (status in ('locked', 'available', 'in_progress', 'completed', 'mastered')),
  accuracy numeric(5,2) default 0,
  best_time int,
  attempts int default 0,
  completed_at timestamptz,
  updated_at timestamptz default now(),
  unique(user_id, lesson_id)
);

create index if not exists idx_user_progress_user_module on public.user_progress(user_id, module_id);

create table if not exists public.spaced_repetition (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  module_id uuid references public.modules(id),
  interval_days int default 1,
  ease_factor numeric(4,2) default 2.5,
  repetitions int default 0,
  next_review_at date not null,
  last_accuracy numeric(5,2),
  updated_at timestamptz default now(),
  unique(user_id, module_id)
);

create index if not exists idx_sr_user_next on public.spaced_repetition(user_id, next_review_at);

create table if not exists public.xp_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  amount int not null,
  reason text not null check (reason in ('lesson_complete','module_complete','streak_bonus','speed_challenge','perfect_score','review_complete','achievement_unlock')),
  reference_id uuid,
  created_at timestamptz default now()
);

create index if not exists idx_xp_user_date on public.xp_transactions(user_id, created_at);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon_url text,
  category text not null check (category in ('streak','xp','speed','accuracy','completion','special')),
  rule_type text not null,
  rule_value int not null,
  xp_reward int default 100,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.user_achievements (
  user_id uuid references auth.users(id) on delete cascade,
  achievement_id uuid references public.achievements(id),
  unlocked_at timestamptz default now(),
  primary key (user_id, achievement_id)
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  action text not null,
  entity text not null,
  entity_id uuid,
  meta jsonb,
  created_at timestamptz default now()
);

create index if not exists idx_audit_actor on public.audit_logs(actor_id, created_at);

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.entitlements enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.exercises enable row level security;
alter table public.user_progress enable row level security;
alter table public.spaced_repetition enable row level security;
alter table public.xp_transactions enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.audit_logs enable row level security;

create policy "profiles_own" on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "progress_own" on public.user_progress for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "sr_own" on public.spaced_repetition for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "xp_own" on public.xp_transactions for select using (user_id = auth.uid());
create policy "user_achievements_own" on public.user_achievements for select using (user_id = auth.uid());
create policy "entitlements_own" on public.entitlements for select using (email = auth.email());
create policy "achievements_read" on public.achievements for select using (is_active = true);

create policy "modules_read" on public.modules for select
using (
  is_published = true and (
    is_free = true or exists (
      select 1 from public.entitlements e
      where e.email = auth.email()
      and e.status = 'active'
    )
  )
);

create policy "lessons_read" on public.lessons for select
using (
  exists (
    select 1 from public.modules m
    where m.id = lessons.module_id
      and m.is_published = true
      and (
        m.is_free = true or exists (
          select 1 from public.entitlements e
          where e.email = auth.email()
          and e.status = 'active'
        )
      )
  )
);

create policy "exercises_read" on public.exercises for select
using (
  exists (
    select 1
    from public.lessons l
    join public.modules m on m.id = l.module_id
    where l.id = exercises.lesson_id
      and l.is_published = true
      and m.is_published = true
      and (
        m.is_free = true or exists (
          select 1 from public.entitlements e
          where e.email = auth.email()
          and e.status = 'active'
        )
      )
  )
);

create policy "audit_admin_only" on public.audit_logs for all
using (
  exists (
    select 1 from public.user_roles ur
    where ur.user_id = auth.uid()
      and ur.role = 'admin'
  )
)
with check (
  exists (
    select 1 from public.user_roles ur
    where ur.user_id = auth.uid()
      and ur.role = 'admin'
  )
);

insert into public.achievements (title, description, category, rule_type, rule_value, xp_reward)
values
  ('Primeira Faísca', 'Completar primeira lição', 'completion', 'lessons_complete', 1, 100),
  ('Sequência de 3', 'Streak de 3 dias', 'streak', 'streak_days', 3, 100),
  ('Uma Semana Sólida', 'Streak de 7 dias', 'streak', 'streak_days', 7, 100),
  ('Mês Completo', 'Streak de 30 dias', 'streak', 'streak_days', 30, 100),
  ('Mestre do ×11', 'Completar módulo ×11', 'completion', 'module_complete', 2, 100),
  ('Velocista', 'Completar primeiro speed challenge', 'speed', 'speed_complete', 1, 100),
  ('Recorde Pessoal', 'Bater personal best', 'speed', 'speed_record', 1, 100),
  ('Fase 1 Conquistada', 'Completar todos os módulos da Fase 1', 'completion', 'phase_complete', 1, 100),
  ('Mil Pontos', 'Acumular 1.000 XP', 'xp', 'xp_total', 1000, 100),
  ('Perfeição', 'Acerto 100% em 5 lições seguidas', 'accuracy', 'perfect_streak', 5, 100),
  ('Dois Sistemas', 'Completar 1 módulo Trachtenberg + 1 Védico', 'special', 'mixed_system', 2, 100),
  ('Sem Descanso', 'Streak de 14 dias', 'streak', 'streak_days', 14, 100);
