import { Sources } from '../components/ui'
import { src } from '../content/sources'
import { useTitle } from '../useTitle'

export function About() {
  useTitle('About this demo')
  return (
    <article className="mx-auto max-w-[44rem] px-4 pt-10 sm:px-6 sm:pt-16">
      <h1 className="text-[clamp(2.25rem,5vw,3.5rem)]">About this demo</h1>
      <div className="mt-6 grid gap-5 text-lg leading-relaxed">
        <p>Mendwell is not a real clinic. It was made to show how a rehabilitation centre’s website could look, move and feel.</p>
        <h2 className="pt-4 text-2xl">What it is not</h2>
        <ul className="grid list-disc gap-2 ps-6">
          <li>It is not medical advice, and it cannot give you a plan.</li>
          <li>The therapists are invented. The charts and the recovery journey use example values.</li>
          <li>The form sends nothing.</li>
        </ul>
        <h2 className="pt-4 text-2xl">Where the information comes from</h2>
        <p>Explanations are written in our own words from NHS and MedlinePlus pages, read in December 2026. Each page links to its sources.</p>
        <Sources sources={[src.physio, src.knee, src.rehab]} />
        <h2 className="pt-4 text-2xl">If you need help now</h2>
        <p>If you are badly hurt or think it is an emergency, call your local emergency number. For anything else, talk to your doctor or physiotherapist.</p>
      </div>
    </article>
  )
}
