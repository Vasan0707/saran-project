import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar.jsx'
import Sidebar from '../../components/layout/Sidebar.jsx'
import styles from './Dashboard.module.css'
import Appointments from './sections/Appointments.jsx'
import Patients from './sections/Patients.jsx'
import MedicalRecords from './sections/MedicalRecords.jsx'
import Prescriptions from './sections/Prescriptions.jsx'
import Profile from './sections/Profile.jsx'

function DoctorDashboard() {
  return (
    <div>
      <Navbar />
      <div className={styles.layout}>
        <Sidebar type="doctor" />
        <main className={styles.content}>
          <Routes>
            <Route path="appointments" element={<Appointments />} />
            <Route path="patients" element={<Patients />} />
            <Route path="records" element={<MedicalRecords />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            <Route path="profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="appointments" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default DoctorDashboard
