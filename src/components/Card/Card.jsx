import styles from './Card.module.css'

function Card({
  title,
  subtitle,
  children,
  footer,
  image,
  imageAlt = '',
  imagePosition = 'top',
  variant = 'default',
  borderRadius,
  borderColor,
  backgroundColor,
  padding,
  shadow,
  className = '',
  style = {},
}) {
  const classes = [
    styles.card,
    styles[variant],
    imagePosition === 'left' ? styles.horizontal : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const inlineStyle = {
    ...(borderRadius !== undefined && { borderRadius }),
    ...(borderColor !== undefined && { borderColor }),
    ...(backgroundColor !== undefined && { backgroundColor }),
    ...(padding !== undefined && { padding }),
    ...(shadow !== undefined && { boxShadow: shadow }),
    ...style,
  }

  const renderImage = () => {
    if (!image) return null
    if (typeof image === 'string') {
      return (
        <img src={image} alt={imageAlt} className={styles.image} />
      )
    }
    return <div className={styles.image}>{image}</div>
  }

  return (
    <div className={classes} style={inlineStyle}>
      {renderImage()}
      <div className={styles.body}>
        {title && <h3 className={styles.title}>{title}</h3>}
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && <div className={styles.content}>{children}</div>}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  )
}

export default Card
