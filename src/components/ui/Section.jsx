import Frame from './Frame'

// Standard section shell: themed background and container around one Frame.
// Long sections pass `frames` and supply several <Frame>s themselves (each is one screen on desktop).
export default function Section({ id, theme = 'dark', className = '', labelledBy, frames, children, ...header }) {
  const titleId = header.title ? `${id}-title` : undefined
  return (
    <section id={id} data-theme={theme} className={className} aria-labelledby={labelledBy ?? titleId}>
      <div className="container">
        {frames ? (
          children
        ) : (
          <Frame titleId={titleId} {...header}>
            {children}
          </Frame>
        )}
      </div>
    </section>
  )
}
