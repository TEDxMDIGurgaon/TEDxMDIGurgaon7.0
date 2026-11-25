import why from '../../content/why.json'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import './Why.css'

export default function Why() {
  return (
    <Section id="why" theme="light" label={why.label} labelledBy="why-heading">
      <h2 id="why-heading" className="sr-only">
        {why.label}
      </h2>
      <div className="why__statements">
        {why.statements.map((statement, index) => (
          <Reveal as="p" key={statement.text} delay={index * 60} className={`why__statement why__statement--${statement.tone}`}>
            {statement.text}
          </Reveal>
        ))}
      </div>

      <div className="why__swaps">
        {why.swaps.map((swap, index) => (
          <Reveal key={swap.in} delay={index * 120} className="why__swap">
            <span className="why__out">{swap.out}</span>
            <span className="why__in">{swap.in}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
