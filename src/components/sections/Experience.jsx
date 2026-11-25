import experience from '../../content/experience.json'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import './Experience.css'

export default function Experience() {
  return (
    <Section id="experience" theme="paper" label={experience.label} title={experience.title}>
      <ul className="grid experience__grid">
        {experience.items.map((item, index) => (
          <Reveal as="li" key={item.title} delay={(index % 3) * 100} className="card experience__item">
            <span className="experience__icon">
              <Icon name={item.icon} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
