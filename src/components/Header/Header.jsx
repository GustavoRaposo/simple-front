import styles from './Header.module.css'

function Header({
  logo,
  logoAlt = '',
  title,
  navLinks = [],
  searchable = false,
  onSearch,
  searchPlaceholder = 'Buscar…',
  actions,
  logoStyle = {},
  titleStyle = {},
  navStyle = {},
  navLinkStyle = {},
  navLinkActiveStyle = {},
  searchStyle = {},
  actionsStyle = {},
  style = {},
  className = '',
  sticky = false,
  height,
}) {
  const containerClass = [styles.header, className].filter(Boolean).join(' ')

  const containerStyle = {
    ...(sticky && { position: 'sticky', top: 0 }),
    ...(height !== undefined && { height }),
    ...style,
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSearch?.(e.target.elements.q.value)
  }

  return (
    <header className={containerClass} style={containerStyle}>
      <div className={styles.brand}>
        {logo && typeof logo === 'string' && (
          <img src={logo} alt={logoAlt} className={styles.logo} style={logoStyle} />
        )}
        {logo && typeof logo !== 'string' && (
          <div className={styles.logo} style={logoStyle}>{logo}</div>
        )}
        {title && (
          <span className={styles.title} style={titleStyle}>{title}</span>
        )}
      </div>

      {navLinks.length > 0 && (
        <nav className={styles.nav} style={navStyle}>
          {navLinks.map(({ label, href, active }) => (
            <a
              key={href}
              href={href}
              className={[
                styles.navLink,
                active ? styles.navLinkActive : '',
              ].filter(Boolean).join(' ')}
              style={{ ...navLinkStyle, ...(active ? navLinkActiveStyle : {}) }}
            >
              {label}
            </a>
          ))}
        </nav>
      )}

      {searchable && (
        <form
          role="search"
          className={styles.search}
          style={searchStyle}
          onSubmit={handleSubmit}
        >
          <input
            name="q"
            type="search"
            placeholder={searchPlaceholder}
            className={styles.searchInput}
            onChange={(e) => onSearch?.(e.target.value)}
          />
        </form>
      )}

      {actions && (
        <div className={styles.actions} style={actionsStyle}>
          {actions}
        </div>
      )}
    </header>
  )
}

export default Header
