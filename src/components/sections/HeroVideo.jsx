import { useEffect, useRef, useState } from 'react'
import { asset, youtubeUrl } from '../../lib/asset'
import { embedUrl, loadYouTubeApi } from '../../lib/youtube'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import Icon from '../ui/Icon'

// One YouTube player: a muted, looping highlight that pauses off-screen, with a sound toggle.
// Visitors who prefer reduced motion get a poster and press play instead of autoplay.
export default function HeroVideo({ video }) {
  const reduced = usePrefersReducedMotion()
  const [requested, setRequested] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [failed, setFailed] = useState(false)

  const boxRef = useRef(null)
  const mountRef = useRef(null)
  const playerRef = useRef(null)
  const mutedRef = useRef(true)
  const visibleRef = useRef(true)

  const load = !reduced || requested

  useEffect(() => {
    if (!load) return undefined
    let cancelled = false
    let timer = 0
    const mount = mountRef.current

    const syncPlayback = () => {
      const player = playerRef.current
      if (!player?.playVideo) return
      if (visibleRef.current && !document.hidden) player.playVideo()
      else player.pauseVideo()
    }

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return
        const iframe = document.createElement('iframe')
        iframe.src = embedUrl(video.id, {
          enablejsapi: 1,
          autoplay: 1,
          mute: mutedRef.current ? 1 : 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          start: video.start,
          origin: window.location.origin,
        })
        iframe.title = `${video.title}, ${video.speaker}`
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture'
        iframe.referrerPolicy = 'strict-origin-when-cross-origin'
        mount.appendChild(iframe)

        playerRef.current = new YT.Player(iframe, {
          events: {
            onReady: syncPlayback,
            // Sticky on purpose: buffering during the loop seek must not bring the poster back.
            onStateChange: (event) => event.data === YT.PlayerState.PLAYING && setPlaying(true),
            onError: () => setFailed(true),
          },
        })

        // While muted, keep the highlight on a short loop.
        timer = window.setInterval(() => {
          const player = playerRef.current
          if (!mutedRef.current || !player?.getCurrentTime) return
          const time = player.getCurrentTime()
          if (time >= video.start + video.loopSeconds || time < video.start - 1) player.seekTo(video.start, true)
        }, 250)
      })
      .catch(() => setFailed(true))

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting
        syncPlayback()
      },
      { threshold: 0.25 },
    )
    observer.observe(boxRef.current)
    document.addEventListener('visibilitychange', syncPlayback)

    return () => {
      cancelled = true
      window.clearInterval(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      playerRef.current?.destroy?.()
      playerRef.current = null
      mount.replaceChildren()
    }
  }, [load, video])

  const toggleSound = () => {
    const player = playerRef.current
    if (!player) return
    if (muted) {
      player.unMute()
      player.setVolume(100)
      player.playVideo()
    } else {
      player.mute()
    }
    mutedRef.current = !muted
    setMuted(!muted)
  }

  const playWithSound = () => {
    mutedRef.current = false
    setMuted(false)
    setRequested(true)
  }

  return (
    <figure className="hero-video" ref={boxRef}>
      <div className="hero-video__frame">
        <div ref={mountRef} className="hero-video__mount" />
        <img
          className={`hero-video__poster ${playing && !failed ? 'is-hidden' : ''}`}
          src={asset(video.poster)}
          alt=""
          width="1280"
          height="720"
          fetchpriority="high"
        />

        {!load && (
          <button type="button" className="hero-video__play" onClick={playWithSound}>
            <Icon name="play" />
            <span>Play talk with sound</span>
          </button>
        )}

        {load && !failed && playing && (
          <button type="button" className="hero-video__sound" onClick={toggleSound} aria-pressed={!muted}>
            <Icon name={muted ? 'soundOff' : 'soundOn'} />
            <span>{muted ? 'Play with sound' : 'Mute'}</span>
          </button>
        )}
      </div>

      <figcaption className="hero-video__caption">
        <span>
          <strong>{video.speaker}</strong> · {video.title} · {video.edition}
        </span>
        <a href={youtubeUrl(video.id, video.start)} target="_blank" rel="noopener noreferrer">
          {failed ? 'Video unavailable here. Watch on YouTube' : 'Watch the full talk'}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  )
}
