import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqs } from '../data/faq';
import SectionLabel from './ui/SectionLabel';
import { FadeIn } from './ui/AnimatedText';

function FAQItem({ faq, open, onToggle }) {
  return (
    <motion.div
      className="border-b group"
      style={{ borderColor: 'rgba(255,255,255,0.07)' }}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between py-6 text-left gap-6 group-hover:text-white transition-colors"
        aria-expanded={open}
      >
        <span
          className="font-semibold text-white/80 group-hover:text-white transition-colors"
          style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', lineHeight: '1.4' }}
        >
          {faq.question}
        </span>
        <motion.span
          className="shrink-0 w-7 h-7 rounded-full border border-white/10 flex items-center justify-center mt-0.5 group-hover:border-ted-red/40 group-hover:bg-ted-red/5 transition-all duration-300"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Plus size={14} className="text-white/50 group-hover:text-ted-red transition-colors duration-300" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-ted-secondary text-sm leading-relaxed max-w-2xl">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState(1);

  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{ background: '#080808' }}
      aria-labelledby="faq-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-16 lg:gap-24">
          {/* Left */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <FadeIn>
              <SectionLabel className="mb-6">FAQs</SectionLabel>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2
                id="faq-heading"
                className="font-black text-white leading-none"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 4.5rem)', letterSpacing: '-0.04em' }}
              >
                Questions
                <br />
                <span className="text-ted-red">answered.</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="body-text mt-5 max-w-xs">
                Can't find what you're looking for? Reach out to us on Instagram or LinkedIn.
              </p>
            </FadeIn>
          </div>

          {/* Right */}
          <div>
            {faqs.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                open={openId === faq.id}
                onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
