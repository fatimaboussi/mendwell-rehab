import { useEffect, useId, useRef, useState } from 'react'
import { useDesign, type Design } from '../design/store'
import { themeOrder, themes } from '../design/themes'
import { Sliders } from './Icons'

const fonts = [
  { value: 'a', name: 'Lexend', note: 'Designed for easy reading', family: '"Lexend Variable"' },
  { value: 'b', name: 'Bricolage + Lexend', note: 'Bolder headings', family: '"Bricolage Grotesque Variable"' },
] as const
const motions = [
  { value: 'auto', name: 'Match device' }, { value: 'full', name: 'Full' }, { value: 'reduced', name: 'Reduced' }, { value: 'off', name: 'Off' },
] as const

export function DesignSwitcher() {
  const { design, update, reset } = useDesign()
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  const wrap = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    wrap.current?.querySelector<HTMLInputElement>('input:checked')?.focus()
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus() } }
    const click = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('keydown', key); document.addEventListener('mousedown', click)
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('mousedown', click) }
  }, [open])

  const choose = (p: Partial<Design>) => { update(p); setStatus('Saved in this browser') }

  return (
    <div ref={wrap} className="relative">
      <button ref={button} type="button" aria-expanded={open} aria-controls={id} onClick={() => { setOpen((o) => !o); setStatus('') }}
        className="press inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-surface px-3 text-[0.9375rem] sm:px-4 font-semibold shadow-[0_0_0_1px_var(--line-strong)] hover-fine:bg-wash aria-expanded:shadow-[0_0_0_2px_var(--accent)]">
        <Sliders className="size-[18px]" /> <span className="max-sm:sr-only">Design</span>
      </button>
      {open && (
        <div id={id} role="dialog" aria-label="Design settings"
          className="popover absolute end-0 top-[calc(100%+10px)] z-50 max-h-[calc(100dvh-6rem)] w-[min(26rem,calc(100vw-1.5rem))] overflow-y-auto rounded-[24px] bg-surface p-2.5 text-ink shadow-pop ring-1 ring-line">
          <p className="px-2 pb-1 pt-1.5 font-display text-lg">Design</p>
          {([['Light themes', false], ['Dark themes', true]] as const).map(([legend, dark]) => (
            <Group key={legend} legend={legend} cols={2}>
              {themeOrder.filter((t) => themes[t].dark === dark).map((t) => {
                const c = themes[t].colors
                return (
                  <Option key={t} name="theme" value={t} checked={design.theme === t} onChange={() => choose({ theme: t })} stacked>
                    <span className="flex h-7 w-full overflow-hidden rounded-[10px] shadow-[inset_0_0_0_1px_var(--line-strong)]" aria-hidden>
                      <i className="flex-[2]" style={{ background: c.ground }} /><i className="flex-1" style={{ background: c.field ?? c.accent }} />
                      {c.bands.slice(0, 3).map((b) => <i key={b} className="flex-[0.5]" style={{ background: b }} />)}
                    </span>
                    <span className="grid leading-tight"><b className="text-[0.9375rem] font-semibold">{themes[t].name}</b><small className="text-[0.8125rem] text-ink-muted">{themes[t].note}</small></span>
                  </Option>
                )
              })}
            </Group>
          ))}
          <Group legend="Font" cols={2}>
            {fonts.map((f) => (
              <Option key={f.value} name="font" value={f.value} checked={design.font === f.value} onChange={() => choose({ font: f.value })} stacked>
                <span className="text-2xl font-bold leading-none" style={{ fontFamily: f.family }} aria-hidden>Aa</span>
                <span className="grid leading-tight"><b className="text-[0.9375rem] font-semibold">{f.name}</b><small className="text-[0.8125rem] text-ink-muted">{f.note}</small></span>
              </Option>
            ))}
          </Group>
          <Group legend="Text size" cols={2}>
            <Option name="size" value="m" checked={design.size === 'm'} onChange={() => choose({ size: 'm' })}><b className="font-semibold">Standard</b></Option>
            <Option name="size" value="l" checked={design.size === 'l'} onChange={() => choose({ size: 'l' })}><b className="text-lg font-semibold">Larger</b></Option>
          </Group>
          <Group legend="Motion" cols={4}>
            {motions.map((m) => (
              <Option key={m.value} name="motion" value={m.value} checked={design.motion === m.value} onChange={() => choose({ motion: m.value })} compact>
                <b className="text-sm font-semibold">{m.name}</b>
              </Option>
            ))}
          </Group>
          <div className="mt-1 flex items-center justify-between border-t border-line px-2 pt-1">
            <button type="button" onClick={() => { reset(); setStatus('Back to the default design') }} className="min-h-11 text-sm font-semibold text-accent hover-fine:underline">Reset to default</button>
            <span className="text-[0.8125rem] text-ink-muted" aria-live="polite">{status}</span>
          </div>
        </div>
      )}
    </div>
  )
}

function Group({ legend, cols, children }: { legend: string; cols: 2 | 4; children: React.ReactNode }) {
  return (
    <fieldset className="m-0 border-0 px-2 pb-3 pt-1">
      <legend className="mb-1.5 p-0 text-sm font-semibold text-ink-muted">{legend}</legend>
      <div className={`grid gap-1.5 ${cols === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2'}`}>{children}</div>
    </fieldset>
  )
}

function Option({ name, value, checked, onChange, stacked, compact, children }: { name: string; value: string; checked: boolean; onChange: () => void; stacked?: boolean; compact?: boolean; children: React.ReactNode }) {
  return (
    <label className={`relative flex min-h-11 cursor-pointer rounded-[14px] shadow-[0_0_0_1px_var(--line)] transition-[box-shadow,background-color] duration-150 hover-fine:bg-wash has-checked:shadow-[0_0_0_2px_var(--accent)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${stacked ? 'flex-col items-start gap-2 p-2.5' : compact ? 'items-center justify-center px-2 text-center' : 'items-center px-3'}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="absolute opacity-0" />
      {children}
    </label>
  )
}
