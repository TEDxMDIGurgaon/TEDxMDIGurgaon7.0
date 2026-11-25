import theme from '../../content/theme.json'
import editions from '../../content/editions.json'
import site from '../../lib/site'
import Section from '../ui/Section'
import Frame from '../ui/Frame'
import Reveal from '../ui/Reveal'
import RichText from '../ui/RichText'
import './Theme.css'

// Frame 1: the theme and the journey so far. Frame 2: the pillars and the closing line.
export default function Theme() {
  return (
    <Section id="theme" theme="red" frames labelledBy="theme-heading" className="theme">
      <Frame label={theme.label}>
        <Reveal>
          <p className="theme__intro">{theme.intro}</p>
          <h2 id="theme-heading" className="theme__title">
            {site.theme.name}
          </h2>
          <p className="theme__tagline">{site.theme.tagline}</p>
          <p className="lead">
            <RichText>{theme.lead}</RichText>
          </p>
        </Reveal>

        <div className="theme__journey">
          <Reveal>
            <h3 className="theme__sub">{theme.journeyLabel}</h3>
          </Reveal>
          <ol className="theme__editions">
            {editions.map((edition, index) => (
              <Reveal as="li" key={edition.number} delay={index * 70} className="theme__edition">
                <span className="theme__num">{edition.number}</span>
                <span className="theme__year">{edition.year}</span>
                <span className="theme__name">{edition.theme}</span>
              </Reveal>
            ))}
            <Reveal as="li" delay={editions.length * 70} className="theme__edition theme__edition--next">
              <span className="theme__num">7.0</span>
              <span className="theme__year">{site.date.label}</span>
              <span className="theme__name">{site.theme.name}</span>
            </Reveal>
          </ol>
        </div>
      </Frame>

      <Frame>
        <ul className="theme__pillars">
          {theme.pillars.map((pillar, index) => (
            <Reveal as="li" key={pillar.from} delay={index * 90}>
              <strong>{pillar.from}</strong> {pillar.to}
            </Reveal>
          ))}
        </ul>

        <Reveal as="p" className="theme__closing">
          <RichText>{theme.closing}</RichText>
        </Reveal>
      </Frame>
    </Section>
  )
}
