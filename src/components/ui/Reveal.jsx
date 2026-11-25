import { useRef } from 'react'
import useInView from '../../hooks/useInView'

// Fades and lifts its content in once, when it scrolls into view. `delay` is in milliseconds.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ '--d': delay, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
