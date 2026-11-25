import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { speakers } from '../data/speakers';
import SectionLabel from './ui/SectionLabel';
import { FadeIn } from './ui/AnimatedText';

function TierBadge({ tier }) {
  if (tier === 1) {
    return (
      <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
        style={{ background: 'rgba(235,0,40,0.12)', color: '#EB0028', border: '1px solid rgba(235,0,40,0.25)' }}>
        <Star size={7} fill="#EB0028" /> Featured
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
      style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.1)' }}>
      Speaker
    </span>
  );
}

function useCardTilt() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-80, 80], [4, -4]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-80, 80], [-5, 5]), { stiffness: 300, damping: 30 });
  const spotX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const spotY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  const onMouseMove = (e, ref) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const onMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  return { rotateX, rotateY, spotX, spotY, onMouseMove, onMouseLeave };
}

/* ── Featured (Raghuram Rajan) ── spans full width ── */
function FeaturedCard({ speaker, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const { rotateX, rotateY, spotX, spotY, onMouseMove, onMouseLeave } = useCardTilt();

  return (
    <motion.div
      ref={ref}
      className="col-span-full relative"
      style={{ perspective: 900 }}
      onMouseMove={(e) => onMouseMove(e, ref)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { onMouseLeave(); setHovered(false); }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative rounded-3xl overflow-hidden"
      >
        {hovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-10 rounded-3xl overflow-hidden"
            style={{
              background: useTransform([spotX, spotY], ([x, y]) =>
                `radial-gradient(350px circle at ${x + 300}px ${y + 120}px, rgba(235,0,40,0.07), transparent 60%)`),
            }}
          />
        )}
        <div className="relative rounded-3xl overflow-hidden"
          style={{ border: '1px solid rgba(235,0,40,0.2)', background: speaker.color }}>
          <div className="p-8 lg:p-12 grid lg:grid-cols-[auto_1fr_1fr] gap-8 items-center">
            {/* Avatar */}
            <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-2xl flex items-center justify-center text-3xl font-black text-white/20 shrink-0"
              style={{ background: 'rgba(235,0,40,0.1)', border: '1px solid rgba(235,0,40,0.2)' }}>
              {speaker.initials}
            </div>
            {/* Identity */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TierBadge tier={1} />
                <span className="text-white/20 text-[10px]">·</span>
                <span className="text-white/30 text-[10px] uppercase tracking-widest">Headline Speaker</span>
              </div>
              <h3 className="font-black text-white leading-tight mb-1"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', letterSpacing: '-0.02em' }}>
                {speaker.name}
              </h3>
              <p className="text-ted-secondary text-sm">{speaker.title}</p>
            </div>
            {/* Talk */}
            <div>
              <p className="text-white/30 text-[10px] uppercase tracking-widest mb-1">Talk</p>
              <p className="text-white font-bold text-lg leading-snug mb-3">{speaker.talk}</p>
              <p className="text-ted-secondary text-sm leading-relaxed">{speaker.teaser}</p>
              <div className="mt-5 flex items-center gap-1.5 text-ted-red text-sm font-semibold group cursor-pointer w-fit">
                <span>Speaker Profile</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Tier-1 card (non-featured) ── */
function Tier1Card({ speaker, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const { rotateX, rotateY, spotX, spotY, onMouseMove, onMouseLeave } = useCardTilt();

  return (
    <motion.div
      ref={ref}
      className="relative"
      style={{ perspective: 700 }}
      onMouseMove={(e) => onMouseMove(e, ref)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { onMouseLeave(); setHovered(false); }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div style={{ rotateX, rotateY }} className="h-full">
        {hovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-10 rounded-2xl overflow-hidden"
            style={{
              background: useTransform([spotX, spotY], ([x, y]) =>
                `radial-gradient(200px circle at ${x + 120}px ${y + 120}px, rgba(235,0,40,0.06), transparent 60%)`),
            }}
          />
        )}
        <div className="h-full rounded-2xl p-6 card-hover"
          style={{ background: speaker.color, border: '1px solid rgba(235,0,40,0.12)' }}>
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-black text-white/25"
              style={{ background: 'rgba(235,0,40,0.08)', border: '1px solid rgba(235,0,40,0.15)' }}>
              {speaker.initials}
            </div>
            <TierBadge tier={1} />
          </div>
          <h3 className="text-white font-bold text-base leading-snug">{speaker.name}</h3>
          <p className="text-ted-secondary text-xs mt-1 mb-3">{speaker.title}</p>
          <div className="h-px bg-white/5 mb-3" />
          <p className="text-white/75 text-sm font-medium leading-snug mb-2">{speaker.talk}</p>
          <p className="text-ted-muted text-xs leading-relaxed line-clamp-2">{speaker.teaser}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Tier-2 card ── */
function Tier2Card({ speaker, index }) {
  const ref = useRef(null);
  const { rotateX, rotateY, onMouseMove, onMouseLeave } = useCardTilt();

  return (
    <motion.div
      ref={ref}
      className="relative"
      style={{ perspective: 700 }}
      onMouseMove={(e) => onMouseMove(e, ref)}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div style={{ rotateX, rotateY }} className="h-full">
        <div className="h-full rounded-2xl p-6 card-hover"
          style={{ background: speaker.color || '#0e0e0e', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-black text-white/20"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {speaker.initials}
            </div>
            <TierBadge tier={2} />
          </div>
          <h3 className="text-white font-bold text-base leading-snug">{speaker.name}</h3>
          <p className="text-ted-secondary text-xs mt-1 mb-3">{speaker.title}</p>
          <div className="h-px bg-white/5 mb-3" />
          <p className="text-white/65 text-sm font-medium leading-snug mb-2">{speaker.talk}</p>
          <p className="text-ted-muted text-xs leading-relaxed line-clamp-2">{speaker.teaser}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Speakers() {
  const featured = speakers.find((s) => s.featured);
  const tier1Rest = speakers.filter((s) => !s.featured && s.tier === 1);
  const tier2 = speakers.filter((s) => s.tier === 2);

  return (
    <section id="speakers" className="relative py-32 overflow-hidden"
      style={{ background: '#080808' }} aria-labelledby="speakers-heading">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-6">
          <div>
            <FadeIn><SectionLabel className="mb-5">Speaker Lineup</SectionLabel></FadeIn>
            <FadeIn delay={0.1}>
              <h2 id="speakers-heading" className="font-black text-white leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)', letterSpacing: '-0.04em' }}>
                Voices that
                <br /><span className="text-ted-red">shift perspectives.</span>
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <p className="body-text max-w-xs">
              Eight remarkable minds. Each talk under 18 minutes.
              Each idea designed to stay with you long after you leave.
            </p>
          </FadeIn>
        </div>

        {/* Featured */}
        {featured && (
          <div className="mb-4">
            <FeaturedCard speaker={featured} index={0} />
          </div>
        )}

        {/* Tier 1 — 4 columns */}
        {tier1Rest.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {tier1Rest.map((s, i) => (
              <Tier1Card key={s.id} speaker={s} index={i} />
            ))}
          </div>
        )}

        {/* Divider + tier-2 label */}
        {tier2.length > 0 && (
          <>
            <div className="flex items-center gap-4 my-6">
              <div className="h-px flex-1 bg-white/5" />
              <span className="text-ted-muted text-[10px] uppercase tracking-widest font-semibold">
                Also Presenting
              </span>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tier2.map((s, i) => (
                <Tier2Card key={s.id} speaker={s} index={i} />
              ))}
            </div>
          </>
        )}

        <FadeIn delay={0.3}>
          <p className="text-center text-ted-muted text-sm mt-12">
            Speaker lineup subject to confirmation.{' '}
            <span className="text-ted-secondary animated-link cursor-pointer hover:text-white transition-colors">
              Stay updated →
            </span>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
