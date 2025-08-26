import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar.jsx'
import Button from '../../components/ui/Button.jsx'
import styles from './LandingPage.module.css'

function LandingPage() {
  return (
    <div>
      <Navbar />
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.grid}>
            <div>
              <h1 className={styles.title}>Your Health, Our Priority</h1>
              <p className={styles.subtitle}>Book appointments, manage records, and connect with trusted doctors.</p>
              <div className={styles.actions}>
                <Link to="/patient/login"><Button size="lg">Patient Login</Button></Link>
                <Link to="/doctor/login"><Button variant="secondary" size="lg">Doctor Login</Button></Link>
              </div>
            </div>
            <div className={styles.art}>
              <div className={styles.card1}></div>
              <div className={styles.card2}></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
