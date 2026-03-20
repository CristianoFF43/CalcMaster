import { corsHeaders } from '../_shared/cors.ts'
import { admin } from '../_shared/supabase-admin.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'PATCH') return new Response('Method not allowed', { status: 405, headers: corsHeaders })

  const body = await req.json()
  const userId = String(body.user_id ?? '')
  const plan = body.plan === 'premium' ? 'premium' : 'free'
  if (!userId) return new Response(JSON.stringify({ error: 'Missing user_id' }), { status: 400, headers: corsHeaders })

  const { error } = await admin.from('profiles').update({ plan, updated_at: new Date().toISOString() }).eq('id', userId)
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: corsHeaders })

  await admin.from('audit_logs').insert({
    actor_id: userId,
    action: 'admin_update_plan',
    entity: 'profiles',
    entity_id: userId,
    meta: { plan },
  })

  return new Response(JSON.stringify({ success: true }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})
