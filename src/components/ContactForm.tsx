import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, Check, ChevronDown, LoaderCircle } from 'lucide-react'
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router'
import { AREAS } from '../data/areas'
import { SITE } from '../data/site'
import { maskPhone, submitContact, validate, type ContactPayload, type Errors } from '../lib/contact'
import { Button } from './ui/Button'

type Status = 'idle' | 'loading' | 'success' | 'error'

const EMPTY: ContactPayload = { nome: '', telefone: '', email: '', area: '', mensagem: '', consentimento: false }
const ORDER: (keyof ContactPayload)[] = ['nome', 'telefone', 'email', 'area', 'mensagem', 'consentimento']

const labelCls = 'block text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-ivory/60'

export function ContactForm() {
  const [data, setData] = useState<ContactPayload>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const [simulated, setSimulated] = useState(true)
  const formRef = useRef<HTMLFormElement>(null)
  const honeypot = useRef<HTMLInputElement>(null)

  const update = (field: keyof ContactPayload) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement
    let value: string | boolean = target.type === 'checkbox' ? target.checked : target.value
    if (field === 'telefone') value = maskPhone(String(value))
    const next = { ...data, [field]: value }
    setData(next)
    if (touched[field]) setErrors(validate(next))
  }

  const blur = (field: keyof ContactPayload) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate(data))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (honeypot.current?.value) return // bot
    const v = validate(data)
    setErrors(v)
    setTouched(Object.fromEntries(ORDER.map((k) => [k, true])))
    const firstInvalid = ORDER.find((k) => v[k])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    setStatus('loading')
    setServerError('')
    const res = await submitContact(data)
    if (res.ok) {
      setSimulated(res.simulated)
      setStatus('success')
      setData(EMPTY)
      setTouched({})
    } else {
      setServerError(res.error)
      setStatus('error')
    }
  }

  const err = (f: keyof ContactPayload) => (touched[f] ? errors[f] : undefined)
  const fieldProps = (f: keyof ContactPayload) => ({
    id: `f-${f}`,
    name: f,
    'aria-invalid': err(f) ? true : undefined,
    'aria-describedby': err(f) ? `e-${f}` : undefined,
    onBlur: blur(f),
  })
  const ErrorMsg = ({ f }: { f: keyof ContactPayload }) =>
    err(f) ? (
      <p id={`e-${f}`} className="mt-2 flex items-center gap-2 text-xs text-[#F0A496]">
        <AlertCircle size={13} aria-hidden="true" /> {err(f)}
      </p>
    ) : null

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            role="status"
            aria-live="polite"
            className="flex min-h-[34rem] flex-col items-start justify-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold">
              <Check size={22} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <h3 className="mt-8 text-[2.2rem] leading-tight text-ivory">Mensagem registrada.</h3>
            <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-ivory/70">
              {simulated
                ? 'Esta é uma versão demonstrativa: nenhum dado foi enviado ou armazenado. Para falar com o escritório agora, utilize o WhatsApp.'
                : 'Obrigado pelo contato. A Faria & Mariotti Advogados retornará pelos meios informados.'}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={SITE.whatsapp.urlWithMessage}>Abrir WhatsApp</Button>
              <Button variant="outline" onClick={() => setStatus('idle')} icon={false}>
                Nova mensagem
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-describedby="form-nota"
            className="grid gap-9 sm:grid-cols-2"
          >
            {/* Honeypot anti-spam */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="f-website">Website</label>
              <input ref={honeypot} id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="f-nome" className={labelCls}>Nome completo</label>
              <input {...fieldProps('nome')} type="text" autoComplete="name" value={data.nome} onChange={update('nome')} className="field-luxe" placeholder="Seu nome" required />
              <ErrorMsg f="nome" />
            </div>
            <div>
              <label htmlFor="f-telefone" className={labelCls}>Telefone / WhatsApp</label>
              <input {...fieldProps('telefone')} type="tel" inputMode="tel" autoComplete="tel-national" value={data.telefone} onChange={update('telefone')} className="field-luxe" placeholder="(22) 00000-0000" required />
              <ErrorMsg f="telefone" />
            </div>
            <div>
              <label htmlFor="f-email" className={labelCls}>E-mail</label>
              <input {...fieldProps('email')} type="email" autoComplete="email" value={data.email} onChange={update('email')} className="field-luxe" placeholder="voce@email.com" required />
              <ErrorMsg f="email" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="f-area" className={labelCls}>Área de interesse</label>
              <div className="relative">
                <select {...fieldProps('area')} value={data.area} onChange={update('area')} className={`field-luxe cursor-pointer pr-8 ${data.area ? '' : 'text-mute/60'}`} required>
                  <option value="" disabled>Selecione uma opção</option>
                  {AREAS.map((a) => (
                    <option key={a.slug} value={a.title}>{a.title}</option>
                  ))}
                  <option value="Outro assunto">Outro assunto</option>
                </select>
                <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-0 top-3 text-gold" />
              </div>
              <ErrorMsg f="area" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="f-mensagem" className={labelCls}>Mensagem</label>
              <textarea {...fieldProps('mensagem')} rows={4} value={data.mensagem} onChange={update('mensagem')} className="field-luxe resize-none" placeholder="Descreva brevemente sua solicitação, sem incluir dados sensíveis." required />
              <ErrorMsg f="mensagem" />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="f-consentimento" className="group flex cursor-pointer items-start gap-4">
                <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <input
                    {...fieldProps('consentimento')}
                    type="checkbox"
                    checked={data.consentimento}
                    onChange={update('consentimento')}
                    className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none border border-ivory/30 transition-colors checked:border-gold checked:bg-gold aria-[invalid=true]:border-[#E58B7B]"
                    required
                  />
                  <Check size={13} strokeWidth={2.2} aria-hidden="true" className="pointer-events-none relative text-ink opacity-0 peer-checked:opacity-100" />
                </span>
                <span className="text-[0.82rem] leading-relaxed text-ivory/65">
                  Autorizo o tratamento dos dados informados exclusivamente para retorno deste contato, nos termos da{' '}
                  <Link to="/politica-de-privacidade" className="text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                    Política de Privacidade
                  </Link>{' '}
                  e da Lei nº 13.709/2018 (LGPD).
                </span>
              </label>
              <ErrorMsg f="consentimento" />
            </div>

            <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" disabled={status === 'loading'} icon={status === 'loading' ? <LoaderCircle size={15} className="animate-spin" /> : undefined}>
                {status === 'loading' ? 'Enviando…' : 'Enviar mensagem'}
              </Button>
              <p id="form-nota" className="max-w-xs text-[0.7rem] leading-relaxed text-mute">
                {SITE.demoMode ? 'Versão demonstrativa: os dados não são enviados nem armazenados.' : 'Seus dados são tratados conforme a LGPD.'}
              </p>
            </div>

            <div aria-live="assertive" className="sm:col-span-2">
              {status === 'error' && (
                <p role="alert" className="flex items-start gap-3 border border-[#E58B7B]/40 bg-[#E58B7B]/5 px-5 py-4 text-sm text-[#F0A496]">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {serverError} Tente novamente em instantes ou fale com o escritório pelo{' '}
                    <a href={SITE.whatsapp.urlWithMessage} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp</a>.
                  </span>
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
