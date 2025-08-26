import { Link, NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className="container">
        <div className={styles.row}>
          <Link to="/" className={styles.logo}>CareLink</Link>
          <nav className={styles.menu}>
            <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ''}>Home</NavLink>
            <a href="#about">About</a>
            <NavLink to="/patient/login" className={({ isActive }) => isActive ? styles.active : ''}>Patient Login</NavLink>
            <NavLink to="/doctor/login" className={({ isActive }) => isActive ? styles.active : ''}>Doctor Login</NavLink>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Navbar
