import { useTitle } from '../useTitle'
export function Privacy() {
  useTitle('Privacy')
  return (
    <article className="mx-auto max-w-[44rem] px-4 pt-10 sm:px-6 sm:pt-16">
      <h1 className="text-[clamp(2.25rem,5vw,3.5rem)]">Privacy</h1>
      <div className="mt-6 grid gap-5 text-lg leading-relaxed">
        <p>This site stores one thing: your design choices (theme, font, text size, motion and story style), saved in your own browser so they are there next time.</p>
        <p>It has no accounts, no cookies, no analytics and no server. The assessment form is a demo and sends nothing anywhere.</p>
        <p>To clear your saved choices, open Design and choose “Reset to default”.</p>
      </div>
    </article>
  )
}
