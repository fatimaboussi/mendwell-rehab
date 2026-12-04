import { useId, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { programmes } from '../content/programmes'
import { NOTE_MAX, emptyAssessment, validateAssessment, validateField, type Assessment as A, type AssessmentErrors } from '../lib/form'
import { Check } from '../components/Icons'
import { btn } from '../components/ui'
import { useTitle } from '../useTitle'

const labels: Record<keyof A, string> = { name: 'Your name', email: 'Email', programme: 'Programme', time: 'Best time for a call', note: 'Anything we should know? (optional)' }
const times = [{ v: 'morning', l: 'Morning' }, { v: 'afternoon', l: 'Afternoon' }, { v: 'evening', l: 'Evening' }]

export function Assessment() {
  useTitle('Request an assessment')
  const [params] = useSearchParams()
  const pre = programmes.some((p) => p.slug === params.get('programme')) ? params.get('programme')! : ''
  const [v, setV] = useState<A>({ ...emptyAssessment, programme: pre })
  const [errors, setErrors] = useState<AssessmentErrors>({})
  const [, setTouched] = useState<Partial<Record<keyof A, boolean>>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'ready'>('idle')
  const summary = useRef<HTMLDivElement>(null)
  const id = useId()
  const fid = (k: keyof A) => `${id}-${k}`

  const blur = (k: keyof A) => { setTouched((t) => ({ ...t, [k]: true })); setErrors((e) => ({ ...e, [k]: validateField(k, v[k]) })) }
  const change = (k: keyof A, value: string) => {
    setV((s) => ({ ...s, [k]: value }))
    // vectorlab:forms: an error clears on the first corrective keystroke; it is re-checked on the next blur
    setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (state === 'sending') return // ignore repeat clicks
    const errs = validateAssessment(v)
    setErrors(errs); setTouched({ name: true, email: true, programme: true, time: true, note: true })
    if (Object.keys(errs).length) { requestAnimationFrame(() => { summary.current?.focus({ preventScroll: true }); summary.current?.scrollIntoView({ block: 'start' }) }); return }
    setState('sending')
    window.setTimeout(() => setState('ready'), 700) // demo: nothing is sent
  }

  if (state === 'ready') {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-16 sm:px-6">
        <div className="rounded-panel bg-surface p-8 shadow-[0_0_0_1px_var(--line)] sm:p-12" role="status">
          <span className="grid size-14 place-items-center rounded-full bg-[var(--button-bg)] text-[var(--button-fg)]"><Check className="size-7" strokeWidth={2.5} /></span>
          <h1 className="mt-6 text-4xl">Request ready</h1>
          <p className="mt-3 text-lg text-ink-muted">This is a demo, so nothing was sent and nothing was stored. In a real centre, someone would call you in the {v.time}.</p>
          <button type="button" className={`${btn.secondary} mt-8`} onClick={() => { setV(emptyAssessment); setTouched({}); setErrors({}); setState('idle') }}>Start a new request</button>
        </div>
      </div>
    )
  }

  const errList = (Object.keys(errors) as (keyof A)[]).filter((k) => errors[k])
  const field = 'w-full min-h-12 rounded-[14px] bg-surface px-4 text-base text-ink shadow-[0_0_0_1.5px_var(--line-strong)] outline-none transition-[box-shadow] duration-150 focus:shadow-[0_0_0_2.5px_var(--accent)] aria-invalid:shadow-[0_0_0_2px_var(--band-2)]'
  const help = (k: keyof A, text?: string) => errors[k]
    ? <p id={`${fid(k)}-msg`} className="mt-1.5 text-sm font-medium text-[var(--band-2)]">{errors[k]}</p>
    : text ? <p id={`${fid(k)}-msg`} className="mt-1.5 text-sm text-ink-muted">{text}</p> : null

  return (
    <div className="mx-auto max-w-2xl px-4 pt-10 sm:px-6 sm:pt-16">
      <h1 className="text-[clamp(2.25rem,5vw,3.5rem)]">Request an assessment</h1>
      <p className="mt-3 text-lg text-ink-muted">Tell us how to reach you and we’ll arrange a first conversation. This is a demo form: it sends nothing.</p>

      <form noValidate onSubmit={submit} className="mt-10 grid gap-6 rounded-panel bg-surface p-6 shadow-[0_0_0_1px_var(--line)] sm:p-9" aria-busy={state === 'sending'}>
        {errList.length > 0 && (
          <div ref={summary} tabIndex={-1} role="alert" className="scroll-mt-28 rounded-card bg-wash p-5 outline-none ring-2 ring-[var(--band-2)]">
            <p className="font-semibold">Please check {errList.length === 1 ? '1 thing' : `${errList.length} things`}:</p>
            <ul className="mt-2 grid gap-1">{errList.map((k) => <li key={k}><a className="underline" href={`#${fid(k)}`} onClick={(e) => { e.preventDefault(); document.getElementById(fid(k))?.focus() }}>{errors[k]}</a></li>)}</ul>
          </div>
        )}
        <div>
          <label htmlFor={fid('name')} className="mb-2 block font-semibold">{labels.name}</label>
          <input id={fid('name')} className={field} autoComplete="name" required value={v.name} aria-invalid={!!errors.name || undefined} aria-describedby={`${fid('name')}-msg`}
            onChange={(e) => change('name', e.target.value)} onBlur={() => blur('name')} />{help('name')}
        </div>
        <div>
          <label htmlFor={fid('email')} className="mb-2 block font-semibold">{labels.email}</label>
          <input id={fid('email')} className={field} type="email" inputMode="email" autoComplete="email" required value={v.email} aria-invalid={!!errors.email || undefined} aria-describedby={`${fid('email')}-msg`}
            onChange={(e) => change('email', e.target.value)} onBlur={() => blur('email')} />{help('email', 'We only use this to reply.')}
        </div>
        <div>
          <label htmlFor={fid('programme')} className="mb-2 block font-semibold">{labels.programme}</label>
          <select id={fid('programme')} className={`${field} appearance-none pe-10`} required value={v.programme} aria-invalid={!!errors.programme || undefined} aria-describedby={`${fid('programme')}-msg`}
            onChange={(e) => change('programme', e.target.value)} onBlur={() => blur('programme')}>
            <option value="">Choose…</option>
            {programmes.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
            <option value="not-sure">Not sure yet</option>
          </select>{help('programme')}
        </div>
        <fieldset aria-describedby={`${fid('time')}-msg`}>
          <legend className="mb-2 font-semibold">{labels.time}</legend>
          <div className="grid grid-cols-3 gap-2" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) blur('time') }}>
            {times.map((t) => (
              <label key={t.v} className="relative flex min-h-12 cursor-pointer items-center justify-center rounded-[14px] font-medium shadow-[0_0_0_1.5px_var(--line-strong)] hover-fine:bg-wash has-checked:shadow-[0_0_0_2.5px_var(--accent)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
                <input id={t.v === 'morning' ? fid('time') : undefined} type="radio" name="time" value={t.v} checked={v.time === t.v} onChange={() => { change('time', t.v); setErrors((e) => ({ ...e, time: undefined })) }} className="absolute opacity-0" />{t.l}
              </label>
            ))}
          </div>{help('time')}
        </fieldset>
        <div>
          <label htmlFor={fid('note')} className="mb-2 block font-semibold">{labels.note}</label>
          <textarea id={fid('note')} rows={4} className={`${field} py-3`} value={v.note} aria-invalid={!!errors.note || undefined} aria-describedby={`${fid('note')}-msg ${fid('note')}-count`}
            onChange={(e) => change('note', e.target.value)} onBlur={() => blur('note')} />
          <div className="flex justify-between gap-4">{help('note', 'Please don’t include medical details.')}<p id={`${fid('note')}-count`} className={`tabular mt-1.5 shrink-0 text-sm ${v.note.length > NOTE_MAX ? 'font-semibold text-[var(--band-2)]' : 'text-ink-muted'}`}>{v.note.length.toLocaleString('en-GB')}/{NOTE_MAX.toLocaleString('en-GB')}</p></div>
        </div>
        <button type="submit" className={`${btn.primary} justify-self-start`} aria-disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Request an assessment'}</button>
      </form>
    </div>
  )
}
