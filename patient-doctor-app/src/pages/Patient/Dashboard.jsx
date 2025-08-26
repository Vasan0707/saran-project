import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar.jsx'
import Sidebar from '../../components/layout/Sidebar.jsx'
import styles from './Dashboard.module.css'
import BookAppointment from './sections/BookAppointment.jsx'
import MyAppointments from './sections/MyAppointments.jsx'
import MedicalRecords from './sections/MedicalRecords.jsx'
import Prescriptions from './sections/Prescriptions.jsx'
import Profile from './sections/Profile.jsx'

function PatientDashboard() {
  return (
    <div>
      <Navbar />
      <div className={styles.layout}>
        <Sidebar type="patient" />
        <main className={styles.content}>
          <Routes>
            <Route path="book" element={<BookAppointment />} />
            <Route path="appointments" element={<MyAppointments />} />
            <Route path="records" element={<MedicalRecords />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            <Route path="profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="book" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default PatientDashboard
