import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
import { FadeIn } from './ui/AnimatedText';

const socials = [
  { label: 'Instagram', icon: Instagram, href: 'https://instagram.com/tedxmdigurgaon' },
  { label: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/tedxmdigurgaon' },
  { label: 'Twitter', icon: Twitter, href: 'https://twitter.com/tedxmdigurgaon' },
  { label: 'YouTube', icon: Youtube, href: 'https://youtube.com/@tedxmdigurgaon' },
];

const links = [
  { label: 'About TEDx', href: 'https://www.ted.com/about/programs-initiatives/tedx-program' },
  { label: 'About MDI Gurgaon', href: 'https://www.mdi.ac.in' },
  { label: 'TEDxMDIGurgaon', href: '#' },
  { label: 'Become a Speaker', href: '#' },
  { label: 'Volunteer', href: '#' },
  { label: 'Sponsor TEDx7.0', href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      className="relative pt-24 pb-10 overflow-hidden"
      style={{ background: '#050505' }}
      aria-label="Site footer"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Top — CTA + logo */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 mb-20">
          {/* Left */}
          <FadeIn>
            <p className="text-white/15 text-xs uppercase tracking-[0.3em] font-semibold mb-3">
              TEDxMDIGurgaon
            </p>
            <h2
              className="font-black text-white leading-none mb-5"
              style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', letterSpacing: '-0.04em' }}
            >
              Ready to be
              <br />
              <span className="text-ted-red">part of it?</span>
            </h2>
            <motion.button
              className="ted-btn-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.querySelector('#tickets')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Your Ticket
              <ArrowRight size={15} />
            </motion.button>
          </FadeIn>

          {/* Right — Newsletter */}
          <FadeIn delay={0.15}>
            <div className="glass rounded-3xl p-7">
              <p className="text-ted-red text-xs font-bold uppercase tracking-widest mb-2">
                Stay Updated
              </p>
              <h3 className="text-white font-bold text-xl mb-1">
                Get TEDx7.0 updates first.
              </h3>
              <p className="text-ted-secondary text-sm mb-6">
                Speaker announcements, behind-the-scenes, and early access — delivered to your inbox.
              </p>

              {subscribed ? (
                <motion.div
                  className="flex items-center gap-3 text-ted-red"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <span className="text-sm font-semibold">You're on the list. See you at TEDx7.0. ✓</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-ted-muted focus:outline-none focus:border-ted-red/50 transition-colors"
                    required
                    aria-label="Email address"
                  />
                  <button
                    type="submit"
                    className="ted-btn-primary px-5 py-3 text-xs rounded-xl"
                    aria-label="Subscribe"
                  >
                    <ArrowRight size={15} />
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>

        {/* Middle — links + socials */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 py-10 border-y" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className="animated-link text-ted-secondary hover:text-white text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {socials.map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-ted-secondary hover:text-white hover:border-white/20 transition-all duration-300 group"
              >
                <Icon size={16} className="group-hover:scale-110 transition-transform duration-200" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10">
          <div className="flex items-center gap-3">
            <span className="font-black text-white text-sm tracking-widest" style={{ letterSpacing: '0.1em' }}>
              TED
            </span>
            <span className="text-white/30 text-xs" style={{ letterSpacing: '0.15em' }}>x</span>
            <span className="text-ted-red font-bold text-sm">MDIGurgaon</span>
            <span className="text-white/15 text-xs ml-2">· TEDx7.0</span>
          </div>

          <p className="text-ted-muted text-xs text-center">
            This independent TEDx event is operated under license from TED. The views expressed are solely those of the speakers.
          </p>

          <p className="text-ted-muted text-xs">
            © {new Date().getFullYear()} TEDxMDIGurgaon
          </p>
        </div>
      </div>
    </footer>
  );
}
