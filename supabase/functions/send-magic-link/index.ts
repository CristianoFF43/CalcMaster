import { corsHeaders } from '../_shared/cors.ts'
import { admin } from '../_shared/supabase-admin.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: corsHeaders })

  const auth = req.headers.get('authorization') ?? ''
  if (!auth.startsWith('Bearer ')) {
    return new Response(JSON.stringify({ error: 'Missing bearer token' }), { status: 401, headers: corsHeaders })
  }

  const payload = await req.json()
  const email = String(payload.email ?? '')
  if (!email) return new Response(JSON.stringify({ error: 'Email is required' }), { status: 400, headers: corsHeaders })

  const { data, error } = await admin.auth.admin.generateLink({
    type: 'magiclink',
    email,
    options: {
      redirectTo: `${Deno.env.get('APP_BASE_URL') ?? ''}/auth/callback`,
    },
  })

  if (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500, headers: corsHeaders })
  }

  return new Response(JSON.stringify({ success: true, link: data.properties.action_link }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})
