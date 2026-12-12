/**
 * Envio do formulário de contato.
 *
 * - Modo demonstração (padrão / sem VITE_CONTACT_ENDPOINT): o envio é apenas
 *   simulado. NENHUM dado pessoal é transmitido ou armazenado.
 * - Produção: defina VITE_CONTACT_ENDPOINT (POST JSON) e garanta base legal,
 *   política de retenção e operador de dados em conformidade com a LGPD.
 */
export type ContactPayload = {
  nome: string
  telefone: string
  email: string
  area: string
  mensagem: string
  consentimento: boolean
}

export type SubmitResult = { ok: true; simulated: boolean } | { ok: false; error: string }

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

export async function submitContact(payload: ContactPayload): Promise<SubmitResult> {
  if (!ENDPOINT || __DEMO_MODE__) {
    await new Promise((r) => setTimeout(r, 1400))
    return { ok: true, simulated: true }
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...payload, origem: 'site', enviadoEm: new Date().toISOString() }),
    })
    if (!res.ok) return { ok: false, error: `Falha no envio (${res.status}).` }
    return { ok: true, simulated: false }
  } catch {
    return { ok: false, error: 'Não foi possível conectar ao servidor.' }
  }
}

/* ---------- Validação ---------- */
export type Errors = Partial<Record<keyof ContactPayload, string>>

export const onlyDigits = (v: string) => v.replace(/\D/g, '')

export function maskPhone(v: string) {
  const d = onlyDigits(v).slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function validate(p: ContactPayload): Errors {
  const e: Errors = {}
  if (p.nome.trim().length < 3) e.nome = 'Informe seu nome completo.'
  const phone = onlyDigits(p.telefone)
  if (phone.length < 10 || phone.length > 11) e.telefone = 'Informe um telefone válido com DDD.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email.trim())) e.email = 'Informe um e-mail válido.'
  if (!p.area) e.area = 'Selecione uma área de interesse.'
  if (p.mensagem.trim().length < 10) e.mensagem = 'Descreva brevemente sua solicitação (mínimo de 10 caracteres).'
  if (!p.consentimento) e.consentimento = 'É necessário autorizar o tratamento dos dados para o contato.'
  return e
}
