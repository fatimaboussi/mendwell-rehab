import { HashRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Placeholder } from './pages/Placeholder'
import { PoseSheet } from './pages/PoseSheet'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Placeholder title="Mendwell" />} />
          {import.meta.env.DEV && <Route path="dev/poses" element={<PoseSheet />} />}
          <Route path="*" element={<Placeholder title="Page" />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
