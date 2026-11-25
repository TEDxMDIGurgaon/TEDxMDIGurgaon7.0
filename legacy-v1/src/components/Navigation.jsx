import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Theme', href: '#theme' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Experience', href: '#experience' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'Dashboard', href: '/dashboard.html', external: true },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={`mx-auto max-w-7xl px-6 flex items-center justify-between transition-all duration-500 ${
            scrolled ? 'glass rounded-2xl py-3 mx-4 lg:mx-8' : ''
          }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group" aria-label="TEDx7.0 Home">
            <span
              className="font-black text-sm tracking-widest text-white"
              style={{ letterSpacing: '0.15em' }}
            >
              TED
            </span>
            <span
              className="text-xs font-bold text-white/40 tracking-widest"
              style={{ letterSpacing: '0.2em' }}
            >
              x
            </span>
            <span className="text-ted-red font-black text-sm" style={{ letterSpacing: '0.05em' }}>
              MDIGurgaon
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  className="animated-link text-sm text-ted-secondary hover:text-white transition-colors duration-200 font-medium"
                >
                  {link.label}
                </a>
              ) : (
                <button
                  key={link.label}
                  onClick={() => handleLinkClick(link.href)}
                  className="animated-link text-sm text-ted-secondary hover:text-white transition-colors duration-200 font-medium"
                >
                  {link.label}
                </button>
              )
            )}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => handleLinkClick('#tickets')}
              className="hidden md:inline-flex ted-btn-primary text-xs py-2.5 px-5"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Book Tickets
            </motion.button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col pt-24 px-6 pb-10 glass-strong md:hidden"
            style={{ background: 'rgba(8,8,8,0.97)' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  onClick={() => handleLinkClick(link.href)}
                  className="text-left text-2xl font-bold text-white/80 hover:text-white transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>
            <div className="mt-auto">
              <button
                onClick={() => handleLinkClick('#tickets')}
                className="w-full ted-btn-primary justify-center py-4 text-base"
              >
                Book Tickets
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
