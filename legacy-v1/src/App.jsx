import Navigation from './components/Navigation';
import Hero from './components/Hero';
import StoryTransition from './components/StoryTransition';
import ThemeReveal from './components/ThemeReveal';
import WhyThisMatters from './components/WhyThisMatters';
import Speakers from './components/Speakers';
import Experience from './components/Experience';
import NetworkViz from './components/NetworkViz';
import Statistics from './components/Statistics';
import VideoMemories from './components/VideoMemories';
import Tickets from './components/Tickets';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#080808' }}>
      <Navigation />
      <main>
        <Hero />
        <StoryTransition />
        <ThemeReveal />
        <WhyThisMatters />
        <Speakers />
        <Experience />
        <NetworkViz />
        <Statistics />
        <VideoMemories />
        <Tickets />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
