import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from './ui/AnimatedText';

const stats = [
  { value: 1000, suffix: '+', label: 'Attendees', sub: 'Across 6 editions' },
  { value: 30, suffix: '+', label: 'Speakers', sub: 'Ideas worth spreading' },
  { value: 100, suffix: '+', label: 'Ideas Shared', sub: 'And counting' },
  { value: 6, suffix: '', label: 'Successful Editions', sub: 'Since 2018' },
];

function Counter({ value, suffix, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 2000;
    const startTime = Date.now();
    const update = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(update);
      else setCount(value);
    };
    requestAnimationFrame(update);
  }, [start, value]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className="text-center group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="font-black text-white tabular-nums leading-none mb-2"
        style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', letterSpacing: '-0.04em' }}
      >
        <Counter value={stat.value} suffix={stat.suffix} start={started} />
      </div>
      <div className="text-white font-semibold text-lg mb-1">{stat.label}</div>
      <div className="text-ted-muted text-sm">{stat.sub}</div>
    </motion.div>
  );
}

export default function Statistics() {
  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{ background: '#050505' }}
      aria-label="TEDxMDI statistics"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(235,0,40,0.05) 0%, transparent 65%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-20">
          <p
            className="font-black text-white/10 leading-none"
            style={{ fontSize: 'clamp(4rem, 12vw, 12rem)', letterSpacing: '-0.06em' }}
            aria-hidden="true"
          >
            IMPACT
          </p>
          <p className="text-ted-secondary text-sm uppercase tracking-[0.3em] font-semibold -mt-4 relative z-10">
            Six years of ideas
          </p>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Subtle divider line */}
        <div className="mt-24 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

        <FadeIn delay={0.3} className="mt-12 text-center">
          <p className="text-ted-secondary text-sm max-w-lg mx-auto">
            From MDI Gurgaon to the world — TEDxMDIGurgaon has been amplifying ideas that matter since 2018.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
