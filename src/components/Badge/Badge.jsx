import styles from './Badge.module.css'

function Badge({
  label,
  variant = 'default',
  color,
  backgroundColor,
  borderRadius,
  fontSize,
  fontWeight,
  icon,
  iconPosition = 'left',
  className = '',
  style = {},
}) {
  const classes = [styles.badge, styles[variant], className]
    .filter(Boolean)
    .join(' ')

  const inlineStyle = {
    ...(color !== undefined && { color }),
    ...(backgroundColor !== undefined && { backgroundColor }),
    ...(borderRadius !== undefined && { borderRadius }),
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...style,
  }

  return (
    <span className={classes} style={inlineStyle}>
      {icon && iconPosition === 'left' && (
        <span className={styles.iconLeft}>{icon}</span>
      )}
      {label}
      {icon && iconPosition === 'right' && (
        <span className={styles.iconRight}>{icon}</span>
      )}
    </span>
  )
}

export default Badge
