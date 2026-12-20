
import { Routes, Route } from 'react-router-dom'
import LeadsDashboard from './pages/LeadsDashboard'
import PrivacyPolicy from './pages/PrivacyPolicy'
import DataDeletion from './pages/DataDeletion'


function App() {
  return (
    <Routes>
      <Route path="/" element={<LeadsDashboard />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/data-deletion" element={<DataDeletion />} />

    </Routes>
  )
}

export default App
