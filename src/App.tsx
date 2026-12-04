import { HashRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Assessment } from './pages/Assessment'
import { Exercises } from './pages/Exercises'
import { Facilities } from './pages/Facilities'
import { Home } from './pages/Home'
import { Journey } from './pages/Journey'
import { NotFound } from './pages/NotFound'
import { PoseSheet } from './pages/PoseSheet'
import { Privacy } from './pages/Privacy'
import { Programme } from './pages/Programme'
import { Programmes } from './pages/Programmes'
import { Team } from './pages/Team'

// HashRouter: GitHub Pages serves static files, so deep links must not need server rewrites.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="journey" element={<Journey />} />
          <Route path="programmes" element={<Programmes />} />
          <Route path="programmes/:slug" element={<Programme />} />
          <Route path="team" element={<Team />} />
          <Route path="facilities" element={<Facilities />} />
          <Route path="exercises" element={<Exercises />} />
          <Route path="assessment" element={<Assessment />} />
          <Route path="about" element={<About />} />
          <Route path="privacy" element={<Privacy />} />
          {import.meta.env.DEV && <Route path="dev/poses" element={<PoseSheet />} />}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
