import { useDesign, type StoryStyle } from '../design/store'

const options: { value: StoryStyle; name: string; note: string }[] = [
  { value: 'scroll', name: 'Scroll scene', note: 'GSAP, pinned and scrubbed' },
  { value: 'css', name: 'Native CSS', note: 'Browser scroll timelines' },
  { value: 'chapters', name: 'Chapters', note: 'One step at a time' },
]

export function StyleSwitch() {
  const { design, update } = useDesign()
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-ink-muted">Story style</legend>
      <div className="inline-grid grid-cols-3 gap-1 rounded-[20px] bg-surface p-1 shadow-[0_0_0_1px_var(--line)]">
        {options.map((o) => (
          <label key={o.value} className="press relative grid min-h-14 cursor-pointer content-center rounded-[16px] px-3 py-1.5 text-center hover-fine:bg-wash has-checked:bg-[var(--button-bg)] has-checked:text-[var(--button-fg)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent sm:px-4">
            <input type="radio" name="story" className="absolute opacity-0" checked={design.story === o.value} onChange={() => update({ story: o.value })} />
            <span className="text-sm font-semibold leading-tight">{o.name}</span>
            <span className="hidden text-xs leading-tight opacity-80 sm:block">{o.note}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
