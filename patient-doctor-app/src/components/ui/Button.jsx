import styles from './Button.module.css'

function Button({ children, variant = 'primary', size = 'md', full = false, ...props }) {
  const className = [
    styles.button,
    styles[variant] || styles.primary,
    styles[size] || styles.md,
    full ? styles.full : ''
  ].join(' ')
  return (
    <button className={className} {...props}>
      {children}
    </button>
  )
}

export default Button
