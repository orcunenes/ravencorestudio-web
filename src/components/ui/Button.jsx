import './Button.css'

function Button({ children, href, variant = 'primary', className = '', icon }) {
  const classes = `btn btn--${variant} ${className}`.trim()
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {icon}
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    )
  }

  return <button className={classes}>{content}</button>
}

export default Button
