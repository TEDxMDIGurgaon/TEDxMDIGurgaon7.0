import { initials } from '../../lib/asset'

// Placeholder shown in place of a photo: the person's initials on a branded tile.
export default function Monogram({ name }) {
  return (
    <div className="monogram" aria-hidden="true">
      {initials(name)}
    </div>
  )
}
