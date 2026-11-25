import { enabledSections } from './lib/site'
import sections from './sections'
import Nav from './components/Nav'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        {enabledSections.map((id) => {
          const Component = sections[id]
          return Component ? <Component key={id} /> : null
        })}
      </main>
      <Footer />
    </>
  )
}
