import styles from './Button.module.css'

function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  rounded = false,
  borderRadius,
  borderColor,
  backgroundColor,
  textColor,
  fontFamily,
  fontSize,
  fontWeight,
  onClick,
  children,
  className = '',
  style = {},
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    rounded ? styles.rounded : '',
    loading ? styles.loading : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const inlineStyle = {
    ...(borderRadius !== undefined && { borderRadius }),
    ...(borderColor !== undefined && { borderColor }),
    ...(backgroundColor !== undefined && { backgroundColor }),
    ...(textColor !== undefined && { color: textColor }),
    ...(fontFamily !== undefined && { fontFamily }),
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...style,
  }

  return (
    <button
      className={classes}
      style={inlineStyle}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {!loading && icon && iconPosition === 'left' && (
        <span className={styles.iconLeft}>{icon}</span>
      )}
      {children}
      {!loading && icon && iconPosition === 'right' && (
        <span className={styles.iconRight}>{icon}</span>
      )}
    </button>
  )
}

export default Button
