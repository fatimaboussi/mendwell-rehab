import { Link } from 'react-router-dom'
import { Figure } from '../figure/Figure'
import { poses } from '../figure/pose'
import { btn } from '../components/ui'
import { useTitle } from '../useTitle'

export function NotFound() {
  useTitle('Page not found')
  return (
    <div className="mx-auto grid max-w-4xl items-center gap-8 px-4 pt-16 sm:px-6 md:grid-cols-[1fr_14rem]">
      <div>
        <h1 className="text-[clamp(2.25rem,5vw,3.5rem)]">This step doesn’t lead anywhere.</h1>
        <p className="mt-4 text-lg text-ink-muted">There’s no page at this address. It may have moved, or the link may have a typo.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/" className={btn.primary}>Go to the home page</Link><Link to="/programmes" className={btn.secondary}>See programmes</Link></div>
      </div>
      <Figure pose={poses['step-up']} className="w-full" />
    </div>
  )
}
