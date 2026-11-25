import { useState } from 'react'
import { asset } from '../../lib/asset'
import { embedUrl } from '../../lib/youtube'
import Icon from './Icon'

// Click-to-load YouTube video: no third-party code loads until the visitor presses play.
// Videos whose owner blocks embedding (`embeddable: false`) open on YouTube in a new tab instead.
export default function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false)
  const label = `${video.title} by ${video.speaker}`
  const poster = (
    <>
      <img src={asset(video.poster)} alt="" width="1280" height="720" loading="lazy" />
      <span className="video-card__icon">
        <Icon name="play" />
      </span>
    </>
  )

  return (
    <figure className="video-card">
      <div className="video-card__frame">
        {playing ? (
          <iframe
            src={embedUrl(video.id, { autoplay: 1, start: video.start })}
            title={`${video.title}, ${video.speaker}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : video.embeddable === false ? (
          <a className="video-card__play" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
            {poster}
            <span className="sr-only">Watch {label} on YouTube (opens in a new tab)</span>
          </a>
        ) : (
          <button type="button" className="video-card__play" onClick={() => setPlaying(true)}>
            {poster}
            <span className="sr-only">Play {label}</span>
          </button>
        )}
      </div>
      <figcaption>
        <strong>{video.speaker}</strong> · {video.edition}
        <br />
        {video.title}      </figcaption>
    </figure>
  )
}
