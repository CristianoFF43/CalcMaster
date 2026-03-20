import { corsHeaders } from '../_shared/cors.ts'
import { admin } from '../_shared/supabase-admin.ts'

type Provider = 'cakto' | 'hotmart' | 'kiwify'
type IncomingPayload = Record<string, unknown> & {
  provider?: Provider
  event?: string
  data?: Record<string, unknown>
}

function eventToStatus(eventName: string) {
  if (['purchase.approved', 'order.completed'].includes(eventName)) return 'active'
  if (['purchase.refunded', 'order.refunded'].includes(eventName)) return 'refunded'
  if (eventName === 'purchase.chargeback') return 'chargeback'
  if (eventName === 'subscription.cancelled') return 'inactive'
  return 'inactive'
}

async function signHmac(secret: string, body: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body))
  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

async function validateSignature(req: Request, provider: Provider, rawBody: string) {
  const secretMap: Record<Provider, string | undefined> = {
    cakto: Deno.env.get('CAKTO_WEBHOOK_SECRET'),
    hotmart: Deno.env.get('HOTMART_WEBHOOK_SECRET'),
    kiwify: Deno.env.get('KIWIFY_WEBHOOK_SECRET'),
  }

  const headerMap: Record<Provider, string> = {
    cakto: 'x-cakto-signature',
    hotmart: 'x-hotmart-hottok',
    kiwify: 'signature',
  }

  const expectedHeader = req.headers.get(headerMap[provider]) ?? ''
  const secret = secretMap[provider]
  if (!secret || !expectedHeader) return false

  const digest = await signHmac(secret, rawBody)
  return digest === expectedHeader
}

function extract(payload: IncomingPayload) {
  const data = (payload.data ?? payload) as Record<string, unknown>
  const email = String(data.email ?? data.buyer_email ?? '')
  const externalOrderId = String(data.order_id ?? data.transaction_id ?? data.id ?? '')
  const event = String(payload.event ?? data.event ?? '')
  return { email, externalOrderId, event }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: corsHeaders })

  const raw = await req.text()
  const payload = JSON.parse(raw) as IncomingPayload
  const provider = payload.provider ?? 'cakto'

  const valid = await validateSignature(req, provider, raw)
  if (!valid) return new Response(JSON.stringify({ error: 'Invalid signature' }), { status: 401, headers: corsHeaders })

  const { email, externalOrderId, event } = extract(payload)
  if (!email || !externalOrderId) {
    return new Response(JSON.stringify({ error: 'Invalid payload' }), { status: 400, headers: corsHeaders })
  }

  const status = eventToStatus(event)

  const { error: entitlementError } = await admin.from('entitlements').upsert(
    {
      email,
      provider,
      external_order_id: externalOrderId,
      status,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'provider,external_order_id', ignoreDuplicates: false },
  )

  if (entitlementError) {
    return new Response(JSON.stringify({ error: entitlementError.message }), { status: 500, headers: corsHeaders })
  }

  const { data: users } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 })
  const existing = users.users.find((user) => user.email?.toLowerCase() === email.toLowerCase())

  if (!existing && status === 'active') {
    await admin.auth.admin.inviteUserByEmail(email, {
      redirectTo: `${Deno.env.get('APP_BASE_URL') ?? ''}/auth/callback`,
    })
  }

  if (existing) {
    await admin
      .from('profiles')
      .upsert({ id: existing.id, email, plan: status === 'active' ? 'premium' : 'free', updated_at: new Date().toISOString() })
  }

  await admin.from('audit_logs').insert({
    actor_id: existing?.id ?? null,
    action: 'webhook_processed',
    entity: 'entitlement',
    meta: { provider, event, email, externalOrderId, status },
  })

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})
