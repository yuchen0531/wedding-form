import { Routes, Route } from 'react-router-dom'
import { GuestFormPage } from './pages/GuestFormPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<GuestFormPage />} />
    </Routes>
  )
}

export default App