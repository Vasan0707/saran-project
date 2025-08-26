import { NavLink } from 'react-router-dom'
import { FaCalendarAlt, FaFileMedical, FaPills, FaUser, FaUsers } from 'react-icons/fa'
import styles from './Sidebar.module.css'

function Sidebar({ type = 'patient' }) {
  const items = type === 'patient'
    ? [
        { to: 'book', label: 'Book Appointment', icon: <FaCalendarAlt /> },
        { to: 'appointments', label: 'My Appointments', icon: <FaCalendarAlt /> },
        { to: 'records', label: 'Medical Records', icon: <FaFileMedical /> },
        { to: 'prescriptions', label: 'Prescriptions', icon: <FaPills /> },
        { to: 'profile', label: 'Profile', icon: <FaUser /> },
      ]
    : [
        { to: 'appointments', label: 'Appointments', icon: <FaCalendarAlt /> },
        { to: 'patients', label: 'Patients', icon: <FaUsers /> },
        { to: 'records', label: 'Medical Records', icon: <FaFileMedical /> },
        { to: 'prescriptions', label: 'Prescriptions', icon: <FaPills /> },
        { to: 'profile', label: 'Profile', icon: <FaUser /> },
      ]

  return (
    <aside className={styles.sidebar}>
      <div className={styles.title}>{type === 'patient' ? 'Patient' : 'Doctor'} Dashboard</div>
      <nav className={styles.nav}>
        {items.map(item => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => [styles.link, isActive ? styles.active : ''].join(' ')}>
            <span className={styles.icon}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
