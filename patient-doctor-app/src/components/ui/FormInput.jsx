import styles from './FormInput.module.css'

function FormInput({ label, error, type = 'text', ...props }) {
  return (
    <div className={styles.field}>
      {label ? <label className={styles.label}>{label}</label> : null}
      <input className={[styles.input, error ? styles.error : ''].join(' ')} type={type} {...props} />
      {error ? <div className={styles.errorText}>{error}</div> : null}
    </div>
  )
}

export default FormInput
