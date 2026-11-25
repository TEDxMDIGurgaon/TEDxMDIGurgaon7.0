import faq from '../../content/faq.json'
import Section from '../ui/Section'
import RichText from '../ui/RichText'
import './Faq.css'

// Native <details> keeps the accordion accessible and works without extra scripting.
export default function Faq() {
  return (
    <Section id="faq" theme="paper" label={faq.label} title={faq.title}>
      <div className="faq__list">
        {faq.items.map((item) => (
          <details key={item.q} className="faq__item" name="faq">
            <summary>{item.q}</summary>
            <p>
              <RichText>{item.a}</RichText>
            </p>
          </details>
        ))}
      </div>
    </Section>
  )
}
