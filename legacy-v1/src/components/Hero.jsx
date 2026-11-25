import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import ParticleField from './ParticleField';
import MagneticButton from './ui/MagneticButton';

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const VIDEO_ID = '0xKkEdv55Q0';
const VIDEO_START = 850;

function VideoCard() {
  const cardRef = useRef(null);
  const playerRef = useRef(null);
  const divRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [ready, setReady] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [5, -5]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-7, 7]), { stiffness: 200, damping: 30 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  useEffect(() => {
    const initPlayer = () => {
      if (!divRef.current || playerRef.current) return;
      playerRef.current = new window.YT.Player(divRef.current, {
        videoId: VIDEO_ID,
        playerVars: {
          start: VIDEO_START,
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: VIDEO_ID,
          controls: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            e.target.playVideo();
            setReady(true);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      // Avoid double-loading the script
      if (!document.getElementById('yt-api-script')) {
        const tag = document.createElement('script');
        tag.id = 'yt-api-script';
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prev) prev();
        initPlayer();
      };
    }

    return () => {
      if (playerRef.current?.destroy) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, []);

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isMuted) {
      player.unMute();
      player.setVolume(100);
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative w-full"
      style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Glow */}
      <div className="absolute -inset-4 rounded-3xl animate-pulse-red opacity-50 pointer-events-none" />

      <motion.div
        style={{ rotateX, rotateY }}
        className="relative rounded-2xl overflow-hidden"
        whileHover={{ scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Border */}
        <div
          className="absolute inset-0 rounded-2xl z-10 pointer-events-none"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(235,0,40,0.3), 0 0 60px rgba(235,0,40,0.15)' }}
        />

        {/* Player container */}
        <div className="aspect-video bg-[#050505] relative">
          <div ref={divRef} className="w-full h-full" />

          {/* Overlay bar — bottom */}
          <div className="absolute bottom-0 left-0 right-0 z-20 p-3 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-between pointer-events-none">
            <div className="pointer-events-none">
              <p className="text-ted-red text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5">
                TEDx6.0 · Metanoia
              </p>
              <p className="text-white text-sm font-semibold">Sangeeta Sindhi Bahl</p>
              <p className="text-white/50 text-xs">Featured Talk</p>
            </div>

            {/* Mute toggle — always pointer-events enabled */}
            <motion.button
              onClick={toggleMute}
              className="pointer-events-auto flex items-center gap-1.5 glass rounded-xl px-3 py-2 hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? (
                <VolumeX size={13} className="text-white/60" />
              ) : (
                <Volume2 size={13} className="text-ted-red" />
              )}
              <span className="text-white text-[10px] font-semibold uppercase tracking-wider">
                {isMuted ? 'Unmute' : 'Muted off'}
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Floating badge */}
      <motion.div
        className="absolute -top-3 -right-3 glass rounded-xl px-3 py-1.5 z-20"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-ted-red text-[10px] font-bold uppercase tracking-widest">Now Playing</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const handleScrollDown = () => {
    document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 70% 0%, rgba(235,0,40,0.06) 0%, transparent 60%), radial-gradient(ellipse at 0% 100%, rgba(235,0,40,0.04) 0%, transparent 50%), #080808',
      }}
      aria-label="Hero"
    >
      <ParticleField count={65} />

      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)' }}
      />

      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-6 pt-28 pb-16 lg:pt-32">
        {/* Desktop: text left, bigger video right */}
        <div className="hidden lg:grid w-full items-center gap-10 xl:gap-14"
          style={{ gridTemplateColumns: '1fr 1.25fr' }}>

          {/* Left */}
          <motion.div
            className="flex flex-col gap-7"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={slideUp} className="flex items-center gap-3">
              <span className="section-label">TEDxMDIGurgaon</span>
              <span className="text-ted-muted text-xs">·</span>
              <span className="text-ted-muted text-xs font-medium tracking-wider uppercase">7th Edition</span>
            </motion.div>

            <motion.div variants={slideUp}>
              <div className="overflow-hidden">
                <h1
                  className="font-black text-white leading-none"
                  style={{ fontSize: 'clamp(3.5rem, 8vw, 8.5rem)', letterSpacing: '-0.04em', lineHeight: '0.88' }}
                >
                  {['Less', 'Rigidity.', 'More', 'Action.'].map((word, i) => (
                    <motion.span
                      key={word}
                      className="block"
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, delay: 0.5 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                      style={
                        word === 'Rigidity.'
                          ? { WebkitTextStroke: '2px rgba(255,255,255,0.15)', color: 'transparent' }
                          : word === 'Action.'
                          ? { color: '#EB0028' }
                          : {}
                      }
                    >
                      {word}
                    </motion.span>
                  ))}
                </h1>
              </div>
              <motion.p
                className="mt-4 text-ted-secondary font-medium text-sm tracking-[0.2em] uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3, duration: 0.8 }}
              >
                Conscious Futures &nbsp;·&nbsp; Ideas → Action → Impact
              </motion.p>
            </motion.div>

            <motion.blockquote
              className="relative glass rounded-2xl p-5 border-l-2"
              variants={slideUp}
              style={{ borderLeftColor: '#EB0028' }}
            >
              <div
                className="absolute -top-4 -left-1 font-serif text-6xl text-ted-red leading-none select-none"
                aria-hidden="true"
                style={{ opacity: 0.25 }}
              >
                "
              </div>
              <p className="text-white/80 text-sm leading-relaxed italic relative z-10">
                Your value does not diminish by saying{' '}
                <span className="text-white font-semibold not-italic">'I was wrong and I can do it better.'</span>{' '}
                Your value increases with less rigidity and more action.
              </p>
              <footer className="mt-2.5">
                <p className="text-ted-red text-xs font-semibold">— Sangeeta Sindhi Bahl</p>
                <p className="text-ted-muted text-xs mt-0.5">TEDx6.0 · Metanoia</p>
              </footer>
            </motion.blockquote>

            <motion.div className="flex flex-wrap gap-3" variants={slideUp}>
              <MagneticButton
                className="ted-btn-primary"
                onClick={() => document.querySelector('#theme')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore TEDx7.0
                <ArrowRight size={15} />
              </MagneticButton>
              <MagneticButton
                className="ted-btn-secondary"
                onClick={() => document.querySelector('#tickets')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Tickets
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right — bigger video */}
          <VideoCard />
        </div>

        {/* Mobile: stacked */}
        <div className="lg:hidden flex flex-col gap-8 w-full">
          <motion.div
            className="flex flex-col gap-7"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={slideUp} className="flex items-center gap-3">
              <span className="section-label">TEDxMDIGurgaon</span>
              <span className="text-ted-muted text-xs font-medium tracking-wider uppercase">7th Edition</span>
            </motion.div>

            <motion.div variants={slideUp}>
              <h1
                className="font-black text-white leading-none"
                style={{ fontSize: 'clamp(3.5rem, 15vw, 7rem)', letterSpacing: '-0.04em', lineHeight: '0.88' }}
              >
                <span className="block">Less</span>
                <span className="block" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.15)', color: 'transparent' }}>Rigidity.</span>
                <span className="block">More</span>
                <span className="block text-ted-red">Action.</span>
              </h1>
              <p className="mt-4 text-ted-secondary font-medium text-xs tracking-[0.15em] uppercase">
                Conscious Futures · Ideas → Impact
              </p>
            </motion.div>

            <motion.div variants={slideUp}>
              <VideoCard />
            </motion.div>

            <motion.blockquote
              className="relative glass rounded-2xl p-5 border-l-2"
              variants={slideUp}
              style={{ borderLeftColor: '#EB0028' }}
            >
              <p className="text-white/80 text-sm leading-relaxed italic">
                "Your value does not diminish by saying{' '}
                <span className="text-white font-semibold not-italic">'I was wrong and I can do it better.'</span>"
              </p>
              <footer className="mt-2">
                <p className="text-ted-red text-xs font-semibold">— Sangeeta Sindhi Bahl</p>
                <p className="text-ted-muted text-[10px] mt-0.5">TEDx6.0 · Metanoia</p>
              </footer>
            </motion.blockquote>

            <motion.div className="flex gap-3" variants={slideUp}>
              <MagneticButton
                className="ted-btn-primary flex-1 justify-center"
                onClick={() => document.querySelector('#tickets')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Tickets
                <ArrowRight size={14} />
              </MagneticButton>
              <MagneticButton
                className="ted-btn-secondary"
                onClick={() => document.querySelector('#theme')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ted-muted hover:text-white transition-colors z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        aria-label="Scroll down"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
