import about from '../../content/about.json'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'

export default function About() {
  return (
    <Section id="about" theme="paper" label={about.label} title={about.headline}>
      <div className="grid grid--cards about__grid">
        {about.blocks.map((block, index) => (
          <Reveal as="article" key={block.title} delay={index * 100} className="card">
            <h3>{block.title}</h3>
            <p>{block.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
