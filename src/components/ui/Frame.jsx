import Reveal from './Reveal'

// One screenful of a section: an optional eyebrow + title + lead header, then the content.
// On desktop a frame is exactly one screen tall (see styles/frames.css); on small screens it just flows.
export default function Frame({ label, title, titleId, lead, className = '', children }) {
  return (
    <div className={`frame ${className}`}>
      {(label || title) && (
        <header className="section-head">
          <Reveal>
            {label && <p className="eyebrow">{label}</p>}
            {title && (
              <h2 id={titleId} className="title">
                {title}
              </h2>
            )}
            {lead && <p className="lead">{lead}</p>}
          </Reveal>
        </header>
      )}
      {children}
    </div>
  )
}
