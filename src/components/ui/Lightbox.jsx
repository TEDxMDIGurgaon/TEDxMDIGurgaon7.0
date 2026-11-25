import { useEffect, useRef } from 'react'
import { asset } from '../../lib/asset'
import Icon from './Icon'

// Modal image viewer built on the native <dialog> (focus trap + Esc handled by the browser).
// `index` is the open photo (or null when closed).
export default function Lightbox({ photos, index, onChange, onClose }) {
  const ref = useRef(null)
  const open = index !== null
  const photo = open ? photos[index] : null

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const step = (delta) => onChange((index + delta + photos.length) % photos.length)

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
  }

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      {photo && (
        <>
          <img className="lightbox__img" src={asset(photo.src)} alt={photo.alt} />
          <div className="lightbox__bar">
            <p className="lightbox__caption">
              {photo.caption} · {index + 1} / {photos.length}
            </p>
            <div className="lightbox__nav">
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous photo">
                <Icon name="prev" />
              </button>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next photo">
                <Icon name="next" />
              </button>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close photo viewer">
                <Icon name="close" />
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
