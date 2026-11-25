import { useRef, useState } from 'react'
import { asset } from '../../lib/asset'
import useAutoplay from '../../hooks/useAutoplay'
import SlideControls from './SlideControls'
import './Slideshow.css'

// One large photo that changes by itself, with a tile for every photo below it.
// Pressing the large photo calls `onOpen(index)` (used to open the lightbox).
export default function Slideshow({ photos, onOpen }) {
  const root = useRef(null)
  const [index, setIndex] = useState(0)
  const photo = photos[index]
  const go = (delta) => setIndex((current) => (current + delta + photos.length) % photos.length)
  const autoplay = useAutoplay(root, () => go(1), 2000)

  return (
    <div ref={root} className="slideshow" role="group" aria-roledescription="slideshow" aria-label="Photos from past editions" {...autoplay.pauseProps}>
      <button type="button" className="slideshow__stage" onClick={() => onOpen(index)}>
        <img className="slideshow__backdrop" src={asset(photo.src)} alt="" aria-hidden="true" />
        <img key={photo.src} className="slideshow__photo" src={asset(photo.src)} alt={photo.alt} width={photo.w} height={photo.h} />
        <span className="sr-only">Open larger view</span>
      </button>

      <div className="slideshow__bar">
        <p className="slideshow__caption" aria-live={autoplay.userPaused ? 'polite' : 'off'}>
          {photo.caption} <span>{index + 1} / {photos.length}</span>
        </p>
        <SlideControls label="Slideshow controls" onPrev={() => go(-1)} onNext={() => go(1)} autoplay={autoplay} />
      </div>

      <ul className="slideshow__tiles">
        {photos.map((tile, tileIndex) => (
          <li key={tile.src}>
            <button type="button" aria-current={tileIndex === index} onClick={() => setIndex(tileIndex)}>
              <img src={asset(tile.src)} alt="" loading="lazy" decoding="async" />
              <span className="sr-only">Show photo {tileIndex + 1}: {tile.caption}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
