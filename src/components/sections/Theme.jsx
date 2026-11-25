import theme from '../../content/theme.json'
import site from '../../lib/site'
import Section from '../ui/Section'
import Frame from '../ui/Frame'
import Reveal from '../ui/Reveal'
import RichText from '../ui/RichText'
import './Theme.css'

// One screen: the theme and what it is made of.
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

        <ul className="theme__pillars">
          {theme.pillars.map((pillar, index) => (
            <Reveal as="li" key={pillar.from} delay={index * 90}>
              <strong>{pillar.from}</strong> {pillar.to}
            </Reveal>
          ))}
        </ul>
      </Frame>
    </Section>
  )
}
