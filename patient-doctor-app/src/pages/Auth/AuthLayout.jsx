import Navbar from '../../components/layout/Navbar.jsx'
import Card from '../../components/ui/Card.jsx'
import styles from './AuthLayout.module.css'

function AuthLayout({ title, subtitle, children }) {
  return (
    <div>
      <Navbar />
      <section className="container page">
        <div className={styles.grid}>
          <div className={styles.info}>
            <h2 className={styles.title}>{title}</h2>
            {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
          </div>
          <Card>
            {children}
          </Card>
        </div>
      </section>
    </div>
  )
}

export default AuthLayout
