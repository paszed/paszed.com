create index if not exists analytics_rate_limits_window_start_idx
  on public.analytics_session_rate_limits (window_start);

create or replace function public.purge_expired_analytics()
returns void
language plpgsql
security invoker
set search_path = pg_catalog
as $$
begin
  delete from public.analytics_events
  where created_at < now() - interval '90 days';

  delete from public.analytics_session_rate_limits
  where window_start < now() - interval '24 hours';
end;
$$;

revoke all on function public.purge_expired_analytics()
  from public, anon, authenticated;

grant execute on function public.purge_expired_analytics()
  to postgres;
