import hero from '../../content/hero.json'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import HeroVideo from './HeroVideo'
import { asset } from '../../lib/asset'
import site, { isEnabled } from '../../lib/site'
import './Hero.css'

// Wraps *word* in the accent colour.
const Accented = ({ children }) =>
  children.split(/\*(.+?)\*/).map((part, index) =>
    index % 2 ? <span key={index} className="accent">{part}</span> : part,
  )

export default function Hero() {
  const { quote } = hero

  return (
    <section id="top" data-theme="dark" className="hero" aria-labelledby="hero-title">
      <img className="hero__bg" src={asset('img/bg/hero-meraki.webp')} alt="" width="1600" height="900" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <Reveal>
            <h1 id="hero-title" className="hero__title">
              {hero.headline.map((line) => (
                <span key={line} className="hero__line">
                  <Accented>{line}</Accented>
                </span>
              ))}
            </h1>
            <p className="hero__theme">
              <strong>{site.edition}</strong> · {site.theme.name}
            </p>
          </Reveal>

          <Reveal delay={150}>
            <blockquote className="hero__quote">
              <p>
                {quote.lead} <em>{quote.emphasis}</em> {quote.tail}
              </p>
              <footer>
                {quote.author}, {quote.source}
              </footer>
            </blockquote>
          </Reveal>

          <Reveal delay={250} className="hero__cta">
            <Button target={hero.primaryCta.target} icon="down">
              {hero.primaryCta.label}
            </Button>
            {isEnabled(hero.secondaryCta.target) && (
              <Button target={hero.secondaryCta.target} variant="ghost">
                {hero.secondaryCta.label}
              </Button>
            )}
          </Reveal>
        </div>

        <Reveal delay={200} className="hero__media">
          <HeroVideo video={hero.video} />
        </Reveal>
      </div>
    </section>
  )
}
