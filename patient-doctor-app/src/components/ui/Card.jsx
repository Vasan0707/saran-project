import styles from './Card.module.css'

function Card({ children, header, footer, className = '' }) {
  return (
    <div className={[styles.card, className].join(' ')}>
      {header ? <div className={styles.header}>{header}</div> : null}
      <div className={styles.body}>{children}</div>
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </div>
  )
}

export default Card
