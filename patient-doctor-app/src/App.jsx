import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/Landing/LandingPage.jsx'
import PatientLogin from './pages/Auth/PatientLogin.jsx'
import PatientSignup from './pages/Auth/PatientSignup.jsx'
import DoctorLogin from './pages/Auth/DoctorLogin.jsx'
import DoctorSignup from './pages/Auth/DoctorSignup.jsx'
import PatientDashboard from './pages/Patient/Dashboard.jsx'
import DoctorDashboard from './pages/Doctor/Dashboard.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/patient/login" element={<PatientLogin />} />
      <Route path="/patient/signup" element={<PatientSignup />} />
      <Route path="/doctor/login" element={<DoctorLogin />} />
      <Route path="/doctor/signup" element={<DoctorSignup />} />
      <Route path="/patient/*" element={<PatientDashboard />} />
      <Route path="/doctor/*" element={<DoctorDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
