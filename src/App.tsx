
import { Routes, Route } from 'react-router-dom'
import LeadsDashboard from './pages/LeadsDashboard'
import PrivacyPolicy from './pages/PrivacyPolicy'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LeadsDashboard />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    </Routes>
  )
}

export default App
