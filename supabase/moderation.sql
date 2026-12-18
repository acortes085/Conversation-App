-- =====================================================================
-- Moderación (bloquear / reportar) y borrado de cuenta
-- Ejecutar en: Supabase Dashboard > SQL Editor > New query
-- (también está añadido al final de schema.sql para instalaciones nuevas)
-- Es idempotente: se puede ejecutar más de una vez.
-- =====================================================================

-- BLOCKS: un usuario bloquea a otro ------------------------------------------
create table if not exists public.blocks (
  blocker_id  uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  blocked_id  uuid not null references public.profiles(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);
create index if not exists blocks_blocked_idx on public.blocks (blocked_id);

-- REPORTS: denuncias de perfiles (las revisa el administrador desde el panel) ---
create table if not exists public.reports (
  id           uuid primary key default gen_random_uuid(),
  reporter_id  uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  reported_id  uuid not null references public.profiles(id) on delete cascade,
  reason       text not null check (reason in ('spam','harassment','fake','inappropriate','minor','other')),
  details      text check (char_length(details) <= 1000),
  created_at   timestamptz not null default now(),
  check (reporter_id <> reported_id)
);
create index if not exists reports_reported_idx on public.reports (reported_id, created_at desc);

alter table public.blocks   enable row level security;
alter table public.reports  enable row level security;

drop policy if exists "blocks_select_own" on public.blocks;
drop policy if exists "blocks_insert_own" on public.blocks;
drop policy if exists "blocks_delete_own" on public.blocks;
create policy "blocks_select_own" on public.blocks
  for select to authenticated using (blocker_id = auth.uid());
create policy "blocks_insert_own" on public.blocks
  for insert to authenticated with check (blocker_id = auth.uid());
create policy "blocks_delete_own" on public.blocks
  for delete to authenticated using (blocker_id = auth.uid());

-- Los reportes solo se pueden crear y ver los propios (el resto, desde el panel de Supabase)
drop policy if exists "reports_insert_own" on public.reports;
drop policy if exists "reports_select_own" on public.reports;
create policy "reports_insert_own" on public.reports
  for insert to authenticated with check (reporter_id = auth.uid());
create policy "reports_select_own" on public.reports
  for select to authenticated using (reporter_id = auth.uid());

-- ¿Hay un bloqueo en cualquiera de los dos sentidos? ---------------------------
-- security definer: quien es bloqueado no puede leer la tabla blocks directamente.
create or replace function public.is_blocked_between(p_x uuid, p_y uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.blocks
     where (blocker_id = p_x and blocked_id = p_y)
        or (blocker_id = p_y and blocked_id = p_x)
  );
$$;
revoke execute on function public.is_blocked_between(uuid, uuid) from public, anon;
grant  execute on function public.is_blocked_between(uuid, uuid) to authenticated;

create or replace function public.conversation_is_blocked(p_conversation uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.conversations c
     where c.id = p_conversation
       and public.is_blocked_between(c.user_a, c.user_b)
  );
$$;
revoke execute on function public.conversation_is_blocked(uuid) from public, anon;
grant  execute on function public.conversation_is_blocked(uuid) to authenticated;

-- No se puede escribir en una conversación bloqueada ---------------------------
drop policy if exists "msg_insert_member" on public.messages;
create policy "msg_insert_member" on public.messages
  for insert to authenticated
  with check (
    sender_id = auth.uid()
    and public.is_conversation_member(conversation_id)
    and not public.conversation_is_blocked(conversation_id)
  );

-- No se puede abrir una conversación con alguien bloqueado ---------------------
create or replace function public.get_or_create_conversation(p_other uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_me uuid := auth.uid();
  v_id uuid;
begin
  if v_me is null then raise exception 'not authenticated'; end if;
  if v_me = p_other then raise exception 'cannot chat with yourself'; end if;
  if not exists (select 1 from public.profiles where id = p_other) then
    raise exception 'user not found';
  end if;
  if public.is_blocked_between(v_me, p_other) then
    raise exception 'blocked';
  end if;

  insert into public.conversations (user_a, user_b)
  values (least(v_me, p_other), greatest(v_me, p_other))
  on conflict (user_a, user_b) do nothing;

  select id into v_id from public.conversations
   where user_a = least(v_me, p_other) and user_b = greatest(v_me, p_other);
  return v_id;
end $$;

-- El buscador oculta a los usuarios bloqueados (en ambos sentidos) -------------
create or replace function public.search_profiles(
  p_native     text default null,
  p_learning   text default null,
  p_level_min  text default null,
  p_level_max  text default null,
  p_country    text default null,
  p_state      text default null,
  p_city       text default null,
  p_timezone   text default null,
  p_mode       text default null,
  p_chat_app   text default null,
  p_gender     text default null,
  p_age_min    int  default null,
  p_age_max    int  default null,
  p_keyword    text default null,
  p_sort       text default 'recent',
  p_limit      int  default 24,
  p_offset     int  default 0
)
returns setof public.profiles
language sql
stable
security invoker
as $$
  select p.*
    from public.profiles p
   where p.onboarded
     and p.id <> auth.uid()
     and not public.is_blocked_between(auth.uid(), p.id)
     and (p_native   is null or exists (select 1 from public.profile_languages l
            where l.profile_id = p.id and l.kind = 'native'   and l.language_code = p_native))
     and (p_learning is null or exists (select 1 from public.profile_languages l
            where l.profile_id = p.id and l.kind = 'learning' and l.language_code = p_learning))
     and (
       (p_level_min is null and p_level_max is null)
       or exists (select 1 from public.profile_languages l
            where l.profile_id = p.id and l.kind = 'learning'
              and (p_learning  is null or l.language_code = p_learning)
              and (p_level_min is null or l.level >= p_level_min)
              and (p_level_max is null or l.level <= p_level_max))
     )
     and (p_country  is null or lower(p.country) = lower(p_country))
     and (p_state    is null or lower(p.state)   = lower(p_state))
     and (p_city     is null or lower(p.city)    = lower(p_city))
     and (p_timezone is null or p.timezone = p_timezone)
     and (p_mode     is null or p_mode = any (p.modes))
     and (p_chat_app is null or p_chat_app = any (p.chat_apps))
     and (p_gender   is null or p.gender = p_gender)
     and (p_age_min  is null or extract(year from now())::int - p.birth_year >= p_age_min)
     and (p_age_max  is null or extract(year from now())::int - p.birth_year <= p_age_max)
     and (p_keyword  is null or p_keyword = ''
          or p.bio ilike '%' || p_keyword || '%'
          or array_to_string(p.interests, ' ') ilike '%' || p_keyword || '%')
   order by
     case when p_sort = 'rating'    then p.rating_avg     end desc nulls last,
     case when p_sort = 'rating'    then p.reviews_count  end desc nulls last,
     case when p_sort = 'last_seen' then p.last_seen_at   end desc nulls last,
     p.created_at desc
   limit  least(coalesce(p_limit, 24), 100)
   offset greatest(coalesce(p_offset, 0), 0);
$$;

-- BORRAR MI CUENTA ------------------------------------------------------------
-- Borra el usuario de auth.users; todo lo demás (perfil, idiomas, mensajes,
-- reseñas, favoritos, bloqueos...) se elimina en cascada.
-- Las fotos del bucket "avatars" las borra el cliente antes, con la API de Storage.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke execute on function public.delete_my_account() from public, anon;
grant  execute on function public.delete_my_account() to authenticated;
