import { useState } from 'react'
import memories from '../../content/memories.json'
import site from '../../lib/site'
import Section from '../ui/Section'
import Frame from '../ui/Frame'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import VideoCard from '../ui/VideoCard'
import Slideshow from '../ui/Slideshow'
import Lightbox from '../ui/Lightbox'
import './Memories.css'

const [mainVideo, ...otherVideos] = memories.videos

// Frame 1: the main talk. Frame 2: more talks. Frame 3: photo slideshow.
export default function Memories() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <Section id="memories" theme="dark" frames labelledBy="memories-title">
      <Frame label={memories.label} title={memories.title} titleId="memories-title">
        <div className="memories__videos">
          <Reveal>
            <VideoCard video={mainVideo} />
          </Reveal>
          <Reveal delay={120} className="memories__more">
            <h3>{memories.videosTitle}</h3>
            <p>{memories.videosText}</p>
            <Button href={site.youtube.channelUrl} variant="ghost" icon="arrow" external>
              {memories.moreTalks.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </Button>
          </Reveal>
        </div>
      </Frame>

      <Frame>
        <ul className="memories__grid">
          {otherVideos.map((video, index) => (
            <Reveal as="li" key={video.id} delay={(index % 3) * 80}>
              <VideoCard video={video} />
            </Reveal>
          ))}
        </ul>
      </Frame>

      <Frame>
        <Slideshow photos={memories.photos} onOpen={setOpenIndex} />
      </Frame>

      <Lightbox photos={memories.photos} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
    </Section>
  )
}
