import team from '../../content/team.json'
import alumni from '../../content/alumni.json'
import { asset } from '../../lib/asset'
import Section from '../ui/Section'
import Frame from '../ui/Frame'
import Reveal from '../ui/Reveal'
import Monogram from '../ui/Monogram'
import './Team.css'

function TeamGroup({ group }) {
  return (
    <div className="team__group">
      <h3 className="team__group-title">{group.title}</h3>
      <ul className="team__grid">
        {group.members.map((member, index) => (
          <Reveal as="li" key={member.name} delay={(index % 6) * 50}>
            <figure className="team__member">
              {member.photo ? (
                <img src={asset(member.photo)} alt="" width="480" height="480" loading="lazy" decoding="async" />
              ) : (
                <Monogram name={member.name} />
              )}
              <figcaption>{member.name}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

function Alumni() {
  return (
    <div className="team__group">
      <h3 className="team__group-title">Alumni</h3>
      <div className="team__alumni">
        {alumni.map((batch) => (
          <details key={batch.batch} className="team__batch">
            <summary>
              Batch {batch.batch} <span>{batch.members.length} members</span>
            </summary>
            <ul>
              {batch.members.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  )
}

// Frame 1: heading and the newest team. Frame 2: earlier teams and alumni.
export default function Team() {
  const [current, ...earlier] = team.groups
  return (
    <Section id="team" theme="light" frames labelledBy="team-title" className="team">
      <Frame label={team.label} title={team.title} titleId="team-title" lead={team.lead}>
        <TeamGroup group={current} />
      </Frame>
      <Frame>
        {earlier.map((group) => (
          <TeamGroup key={group.title} group={group} />
        ))}
        <Alumni />
      </Frame>
    </Section>
  )
}
