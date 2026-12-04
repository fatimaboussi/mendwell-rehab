import { HashRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Placeholder } from './pages/Placeholder'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Placeholder title="Mendwell" />} />
          <Route path="*" element={<Placeholder title="Page" />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
