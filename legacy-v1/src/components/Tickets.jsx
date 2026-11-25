import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { tickets } from '../data/tickets';
import SectionLabel from './ui/SectionLabel';
import { FadeIn } from './ui/AnimatedText';
import MagneticButton from './ui/MagneticButton';

const tagColors = {
  red: { bg: 'rgba(235,0,40,0.12)', text: '#EB0028', border: 'rgba(235,0,40,0.25)' },
  orange: { bg: 'rgba(255,120,0,0.10)', text: '#FF7800', border: 'rgba(255,120,0,0.2)' },
  blue: { bg: 'rgba(60,120,255,0.10)', text: '#6090FF', border: 'rgba(60,120,255,0.2)' },
  gold: { bg: 'rgba(200,160,40,0.10)', text: '#C8A028', border: 'rgba(200,160,40,0.2)' },
};

function TicketCard({ ticket, selected, onSelect, index }) {
  const tc = tagColors[ticket.tagColor] || tagColors.red;
  const isPopular = ticket.popular;

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Popular ring */}
      {isPopular && (
        <div
          className="absolute -inset-px rounded-3xl pointer-events-none z-10"
          style={{ background: 'linear-gradient(135deg, rgba(235,0,40,0.5), rgba(235,0,40,0.1))', padding: '1px' }}
        >
          <div className="rounded-3xl w-full h-full" style={{ background: '#080808' }} />
        </div>
      )}

      <div
        className="relative rounded-3xl p-7 flex flex-col h-full cursor-pointer transition-all duration-500 z-20"
        style={{
          background: selected === ticket.id
            ? 'rgba(235,0,40,0.08)'
            : isPopular
            ? 'rgba(235,0,40,0.04)'
            : '#0E0E0E',
          border: selected === ticket.id
            ? '1px solid rgba(235,0,40,0.4)'
            : isPopular
            ? '1px solid rgba(235,0,40,0.2)'
            : '1px solid rgba(255,255,255,0.06)',
          boxShadow: selected === ticket.id
            ? '0 0 40px rgba(235,0,40,0.12)'
            : 'none',
        }}
        onClick={() => onSelect(ticket.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onSelect(ticket.id)}
        aria-pressed={selected === ticket.id}
      >
        {/* Tag */}
        <div className="flex items-center justify-between mb-5">
          <span
            className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full px-3 py-1"
            style={{ background: tc.bg, color: tc.text, border: `1px solid ${tc.border}` }}
          >
            {isPopular && <Zap size={9} />}
            {ticket.tag}
          </span>
          {ticket.originalPrice && (
            <span className="text-ted-muted text-xs line-through">{ticket.originalPrice}</span>
          )}
        </div>

        {/* Type */}
        <p className="text-white/50 text-xs uppercase tracking-widest mb-1">{ticket.type}</p>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-6">
          <span
            className="font-black text-white leading-none"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', letterSpacing: '-0.04em' }}
          >
            {ticket.price}
          </span>
          <span className="text-ted-muted text-sm">/ person</span>
        </div>

        {/* Benefits */}
        <ul className="space-y-2.5 flex-1 mb-8">
          {ticket.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2.5">
              <Check
                size={13}
                className="mt-0.5 shrink-0"
                style={{ color: isPopular ? '#EB0028' : 'rgba(255,255,255,0.4)' }}
              />
              <span className="text-ted-secondary text-sm">{benefit}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <MagneticButton
          className={`w-full py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 ${
            isPopular
              ? 'ted-btn-primary justify-center'
              : 'ted-btn-secondary justify-center'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(ticket.id);
          }}
        >
          {ticket.cta}
        </MagneticButton>
      </div>
    </motion.div>
  );
}

export default function Tickets() {
  const [selected, setSelected] = useState('general');

  return (
    <section
      id="tickets"
      className="relative py-32 overflow-hidden"
      style={{ background: '#050505' }}
      aria-labelledby="tickets-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(235,0,40,0.04) 0%, transparent 60%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <SectionLabel className="mb-5 justify-center">Reserve Your Seat</SectionLabel>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              id="tickets-heading"
              className="font-black text-white leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)', letterSpacing: '-0.04em' }}
            >
              Be part of the
              <br />
              <span className="text-ted-red">movement.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="body-text mt-5 max-w-md mx-auto">
              Limited seats. Unlimited ideas. Choose the experience that's right for you.
            </p>
          </FadeIn>
        </div>

        {/* Ticket grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {tickets.map((ticket, i) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              selected={selected}
              onSelect={setSelected}
              index={i}
            />
          ))}
        </div>

        {/* Note */}
        <FadeIn delay={0.4} className="text-center mt-10">
          <p className="text-ted-muted text-sm">
            All prices are inclusive of taxes. Student Pass requires valid student ID at entry.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
