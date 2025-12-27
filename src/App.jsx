import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Dashboard from './pages/Dashboard'
import MatchDetails from './pages/MatchDetails'
import PlayerDetails from './pages/PlayerDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/match/:id" element={<MatchDetails />} />
        <Route path="/player/:id" element={<PlayerDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
