import { corsHeaders } from '../_shared/cors.ts'
import { admin } from '../_shared/supabase-admin.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: corsHeaders })

  const [{ count: profilesCount }, { count: premiumCount }, { count: progressDone }] = await Promise.all([
    admin.from('profiles').select('*', { count: 'exact', head: true }),
    admin.from('profiles').select('*', { count: 'exact', head: true }).eq('plan', 'premium'),
    admin.from('user_progress').select('*', { count: 'exact', head: true }).in('status', ['completed', 'mastered']),
  ])

  const conversion = profilesCount ? ((premiumCount ?? 0) / profilesCount) * 100 : 0

  return new Response(
    JSON.stringify({
      total_users: profilesCount ?? 0,
      premium_users: premiumCount ?? 0,
      free_to_premium_conversion: Number(conversion.toFixed(2)),
      completed_lessons: progressDone ?? 0,
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
  )
})
