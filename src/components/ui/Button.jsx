import Icon from './Icon'

// A link styled as a button; size="sm" makes it smaller. In-page targets ("theme") and full URLs both work.
export default function Button({ href, target, variant = 'primary', size, icon, external, children, ...rest }) {
  const link = target ? `#${target}` : href
  return (
    <a
      className={`btn btn--${variant}${size ? ` btn--${size}` : ''}`}
      href={link}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
      {icon && <Icon name={icon} />}
    </a>
  )
}
