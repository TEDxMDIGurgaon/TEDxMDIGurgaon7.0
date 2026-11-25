import Icon from './Icon'

// A link styled as a button; size="sm" makes it smaller. In-page targets ("theme") and full URLs both work.
export default function Button({ href, target, variant = 'primary', size, icon, external, children, ...rest }) {
  const className = `btn btn--${variant}${size ? ` btn--${size}` : ''}`
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} />}
    </>
  )
  if (href || target) {
    return (
      <a
        className={className}
        href={target ? `#${target}` : href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={className} {...rest}>
      {content}
    </button>
  )
}
