import type { ReactNode } from 'react'
import type { Source } from '../content/types'
import { External } from './Icons'

export const btn = {
  primary: 'press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--button-bg)] px-6 font-semibold text-[var(--button-fg)] shadow-soft hover-fine:bg-[var(--button-bg-hover)]',
  secondary: 'press inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 font-semibold text-ink shadow-[0_0_0_1.5px_var(--line-strong)] hover-fine:bg-wash',
  /** Buttons that sit on the theme's colour panel (bg-field): always the panel's own text colour pair */
  fieldPrimary: 'press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-on-field px-6 font-semibold text-field shadow-soft hover-fine:opacity-90',
  fieldSecondary: 'press inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 font-semibold text-on-field shadow-[0_0_0_1.5px_var(--on-field)] hover-fine:bg-on-field/10',
}

export function PageHeader({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <header className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-16">
      <h1 className="max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)]">{title}</h1>
      {lead && <p className="mt-4 max-w-[56ch] text-lg text-ink-muted">{lead}</p>}
      {children}
    </header>
  )
}

export function Sources({ sources }: { sources: Source[] }) {
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted">
      <span>Sources:</span>
      {sources.map((s) => (
        <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 underline">
          {s.title}, {s.publisher}<External className="size-3.5" /><span className="sr-only">(opens in a new tab)</span>
        </a>
      ))}
    </p>
  )
}

export function Demo() {
  return <span className="ms-2 inline-block rounded-chip px-1.5 py-0.5 align-middle text-[0.6875rem] font-semibold tracking-[0.02em] text-ink-muted shadow-[inset_0_0_0_1px_currentColor]">DEMO</span>
}

/** Line-drawn monogram: a circle and initials, no faces. */
export function Monogram({ initials, band }: { initials: string; band: number }) {
  return (
    <span aria-hidden className="relative inline-grid size-16 shrink-0 place-items-center rounded-full font-display text-lg shadow-[inset_0_0_0_2px_var(--ink)]">
      {initials}
      <span className="absolute -bottom-0.5 end-0 size-4 rounded-full ring-2 ring-[var(--surface)]" style={{ background: `var(--band-${band})` }} />
    </span>
  )
}
