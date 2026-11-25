import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { themes } from '../data/themes';
import SectionLabel from './ui/SectionLabel';
import { FadeIn } from './ui/AnimatedText';

export default function ThemeReveal() {
  const past = themes.filter((t) => !t.isNew);
  const current = themes.find((t) => t.isNew);

  return (
    <section
      id="theme"
      className="relative pt-16 pb-32 overflow-hidden"
      style={{ background: '#080808' }}
      aria-labelledby="theme-heading"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <FadeIn>
            <SectionLabel className="mb-6">The Evolution</SectionLabel>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2
              id="theme-heading"
              className="font-black text-white leading-none"
              style={{ fontSize: 'clamp(3rem, 7vw, 7rem)', letterSpacing: '-0.04em' }}
            >
              Conscious
              <br />
              <span className="text-ted-red">Futures.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mt-6 body-text max-w-xl">
              Six years. Six transformative themes. Each one a stepping stone — building on what came
              before, pointing toward what comes next.
            </p>
          </FadeIn>
        </div>

        {/* Timeline — past themes */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-4 md:left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent md:hidden" />

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {past.map((theme, i) => (
              <motion.div
                key={theme.edition}
                className="glass rounded-2xl p-4 group card-hover relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-ted-red/0 to-ted-red/0 group-hover:from-ted-red/5 transition-all duration-500 rounded-2xl" />
                <div className="relative z-10">
                  <p className="text-ted-red text-[10px] font-bold uppercase tracking-widest mb-1">
                    {theme.year}
                  </p>
                  <p className="text-white/30 text-[10px] uppercase tracking-wider mb-3">
                    {theme.edition}
                  </p>
                  <p className="text-white font-semibold text-sm leading-snug">{theme.theme}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Arrow */}
          <motion.div
            className="flex items-center gap-3 mb-6 ml-2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="h-px bg-gradient-to-r from-white/10 to-ted-red/50 flex-1" />
            <ArrowRight size={16} className="text-ted-red" />
          </motion.div>

          {/* Current theme — hero card */}
          {current && (
            <motion.div
              className="relative rounded-3xl overflow-hidden"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Red glow bg */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(235,0,40,0.12) 0%, rgba(235,0,40,0.04) 50%, rgba(8,8,8,0) 100%)',
                }}
              />
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ border: '1px solid rgba(235,0,40,0.25)' }}
              />

              <div className="relative z-10 p-8 lg:p-12">
                <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-ted-red text-xs font-bold uppercase tracking-widest">
                        {current.year}
                      </span>
                      <span className="glass rounded-full px-3 py-1">
                        <span className="text-white/60 text-xs uppercase tracking-widest font-semibold">
                          {current.edition}
                        </span>
                      </span>
                      <span className="glass rounded-full px-3 py-1">
                        <span className="text-ted-red text-xs font-bold uppercase tracking-widest">
                          Now
                        </span>
                      </span>
                    </div>

                    <h3
                      className="font-black text-white leading-none mb-3"
                      style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', letterSpacing: '-0.03em' }}
                    >
                      {current.theme}
                    </h3>
                    <p className="text-ted-red font-semibold text-lg tracking-wide">
                      {current.subtitle}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <p className="body-text text-lg leading-relaxed">{current.description}</p>

                    <div className="grid grid-cols-2 gap-3 pt-4">
                      {[
                        { label: 'Ideas become', value: 'Movements' },
                        { label: 'Innovation becomes', value: 'Responsibility' },
                        { label: 'Leadership becomes', value: 'Impact' },
                        { label: 'Mindset becomes', value: 'Action' },
                      ].map(({ label, value }) => (
                        <div key={value} className="glass rounded-xl p-3">
                          <p className="text-ted-muted text-[10px] uppercase tracking-wider mb-1">{label}</p>
                          <p className="text-white font-semibold text-sm">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
