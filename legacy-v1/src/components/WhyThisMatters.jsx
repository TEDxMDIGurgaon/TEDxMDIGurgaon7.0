import { motion } from 'framer-motion';
import SectionLabel from './ui/SectionLabel';
import { FadeIn } from './ui/AnimatedText';

const statements = [
  {
    number: '01',
    bold: 'Ideas are easy.',
    rest: ' Transformation isn\'t.',
  },
  {
    number: '02',
    bold: 'Progress begins',
    rest: ' with intellectual humility.',
  },
  {
    number: '03',
    bold: 'The future belongs',
    rest: ' to those willing to rethink.',
  },
  {
    number: '04',
    bold: 'Less certainty.',
    rest: ' More curiosity.',
  },
];

const beliefs = [
  { title: 'Mindset Shift', body: 'Growth is not a destination. It is the willingness to be wrong, adapt, and move forward with clarity.' },
  { title: 'Conscious Action', body: 'Every talk at TEDx7.0 is designed to move you — from passive observer to active agent of change.' },
  { title: 'Collective Impact', body: 'Ideas multiply when shared. TEDx7.0 is where individual sparks become collective movements.' },
];

export default function WhyThisMatters() {
  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{ background: '#080808' }}
      aria-labelledby="why-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Label + headline */}
        <div className="mb-24 max-w-4xl">
          <FadeIn>
            <SectionLabel className="mb-6">Why This Matters</SectionLabel>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              id="why-heading"
              className="font-black text-white leading-none"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)', letterSpacing: '-0.04em' }}
            >
              The world doesn't need
              <br />
              more <span className="text-ted-red">perfect plans.</span>
              <br />
              It needs <span style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)', color: 'transparent' }}>bold action.</span>
            </h2>
          </FadeIn>
        </div>

        {/* Main grid — statements left, beliefs right */}
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-24">
          {/* Statements */}
          <div className="space-y-0">
            {statements.map((s, i) => (
              <motion.div
                key={s.number}
                className="group border-b border-white/5 py-8 flex items-start gap-8 hover:border-white/15 transition-colors duration-300"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-ted-muted text-xs font-mono mt-1.5 shrink-0 group-hover:text-ted-red transition-colors duration-300">
                  {s.number}
                </span>
                <p
                  className="font-bold text-white/70 group-hover:text-white/90 transition-colors duration-300"
                  style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2.8rem)', lineHeight: '1.15', letterSpacing: '-0.02em' }}
                >
                  <span className="text-white">{s.bold}</span>
                  {s.rest}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Belief cards */}
          <div className="flex flex-col justify-center gap-5">
            {beliefs.map((belief, i) => (
              <motion.div
                key={belief.title}
                className="glass rounded-2xl p-6 group card-hover"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-1 h-full self-stretch rounded-full bg-ted-red opacity-60 group-hover:opacity-100 transition-opacity duration-300 shrink-0" />
                  <div>
                    <h3 className="text-white font-semibold mb-2">{belief.title}</h3>
                    <p className="text-ted-secondary text-sm leading-relaxed">{belief.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Pull quote */}
            <motion.div
              className="mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <p
                className="font-black text-white/20 italic leading-tight"
                style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)', letterSpacing: '-0.02em' }}
              >
                "Less perfection.
                <br />
                <span className="text-white/40">More action."</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
