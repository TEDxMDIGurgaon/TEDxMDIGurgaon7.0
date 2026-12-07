import { asset } from '../../lib/asset'
import { titleCase } from '../../lib/text'
import Monogram from './Monogram'

// One person: photo (or monogram when no photo is available), name, role and optional bio.
export default function SpeakerCard({ name, role, bio, photo, tag }) {
  return (
    <article className="speaker">
      <div className="speaker__media">
        {photo ? (
          <img src={asset(photo)} alt={name} width="640" height="800" loading="lazy" decoding="async" />
        ) : (
          <Monogram name={name} />
        )}
      </div>
      <div className="speaker__copy">
        {tag && <p className="speaker__tag">{tag}</p>}
        <h3 className="speaker__name">{name}</h3>
        <p className="speaker__role">{titleCase(role)}</p>
        {bio && <p className="speaker__bio">{bio}</p>}
      </div>
    </article>
  )
}
