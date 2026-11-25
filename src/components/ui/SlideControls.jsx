import Icon from './Icon'

// Previous, pause/play and next buttons shared by the slideshow and the speaker carousel.
// `autoplay` is the object returned by useAutoplay.
export default function SlideControls({ label, onPrev, onNext, autoplay }) {
  return (
    <div className="slide-controls" role="group" aria-label={label}>
      <button type="button" className="icon-btn" onClick={onPrev} aria-label="Previous">
        <Icon name="prev" />
      </button>
      {autoplay.canAutoplay && (
        <button
          type="button"
          className="icon-btn"
          onClick={autoplay.toggle}
          aria-label={autoplay.userPaused ? 'Play automatically' : 'Pause automatic movement'}
        >
          <Icon name={autoplay.userPaused ? 'play' : 'pause'} />
        </button>
      )}
      <button type="button" className="icon-btn" onClick={onNext} aria-label="Next">
        <Icon name="next" />
      </button>
    </div>
  )
}
