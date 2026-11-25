import { asset } from '../../lib/asset'

// The TEDxMDIGurgaon wordmark (public/img/logo.png, transparent so it works on any dark background).
export default function Logo({ className = '', alt = '' }) {
  return <img className={className} src={asset('img/logo.png')} alt={alt} width="956" height="144" />
}
