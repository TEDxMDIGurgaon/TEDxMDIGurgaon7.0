import { useRef } from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './ui/SectionLabel';
import { FadeIn } from './ui/AnimatedText';

const topics = [
  { icon: '◈', title: 'Innovation', desc: 'Rethinking systems from first principles.' },
  { icon: '◉', title: 'Leadership', desc: 'Conscious leadership for a complex world.' },
  { icon: '◌', title: 'AI & Technology', desc: 'Intelligence with responsibility.' },
  { icon: '◎', title: 'Design Thinking', desc: 'Empathy as a problem-solving tool.' },
  { icon: '◍', title: 'Entrepreneurship', desc: 'Building movements, not just businesses.' },
  { icon: '◐', title: 'Climate & Planet', desc: 'Designing for 2050 and beyond.' },
  { icon: '◑', title: 'Human Psychology', desc: 'Why we think, feel, and decide.' },
  { icon: '◒', title: 'Purpose & Meaning', desc: 'Finding your reason to act.' },
  { icon: '◓', title: 'Governance', desc: 'Systems that serve people.' },
  { icon: '◔', title: 'Future of Work', desc: 'Reimagining how we build and create.' },
];

export default function Experience() {
  const scrollRef = useRef(null);

  return (
    <section
      id="experience"
      className="relative py-32 overflow-hidden"
      style={{ background: '#0a0a0a' }}
      aria-labelledby="experience-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col lg:flex-row lg:items-end gap-6 justify-between">
          <div>
            <FadeIn>
              <SectionLabel className="mb-5">What You'll Experience</SectionLabel>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2
                id="experience-heading"
                className="font-black text-white leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)', letterSpacing: '-0.04em' }}
              >
                Ten domains.
                <br />
                <span className="text-ted-red">One purpose.</span>
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <p className="body-text max-w-xs">
              Talks spanning the most urgent domains of human progress — curated for depth, not breadth.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Scrollable cards */}
      <div
        ref={scrollRef}
        className="experience-scroll flex gap-4 overflow-x-auto px-6 pb-4 max-w-7xl mx-auto"
        style={{ cursor: 'grab' }}
        onMouseDown={(e) => {
          const el = scrollRef.current;
          if (!el) return;
          el.style.cursor = 'grabbing';
          const startX = e.pageX - el.offsetLeft;
          const scrollLeft = el.scrollLeft;
          const onMove = (ev) => { el.scrollLeft = scrollLeft - (ev.pageX - el.offsetLeft - startX); };
          const onUp = () => { el.style.cursor = 'grab'; window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
          window.addEventListener('mousemove', onMove);
          window.addEventListener('mouseup', onUp);
        }}
      >
        {topics.map((topic, i) => (
          <motion.div
            key={topic.title}
            className="group relative shrink-0 w-64 rounded-2xl p-6 glass card-hover"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
          >
            {/* Hover bg */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-ted-red/0 to-ted-red/0 group-hover:from-ted-red/5 group-hover:to-transparent transition-all duration-500" />

            <div className="relative z-10">
              <span
                className="block text-4xl text-white/15 group-hover:text-ted-red/40 transition-colors duration-300 mb-4 font-mono"
                aria-hidden="true"
              >
                {topic.icon}
              </span>
              <h3 className="text-white font-bold text-lg mb-2">{topic.title}</h3>
              <p className="text-ted-secondary text-sm leading-relaxed">{topic.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Gradient fade right */}
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none" />
    </section>
  );
}
