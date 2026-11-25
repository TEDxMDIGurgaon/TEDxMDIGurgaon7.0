import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import SectionLabel from './ui/SectionLabel';
import { FadeIn } from './ui/AnimatedText';

const videos = [
  {
    id: '0xKkEdv55Q0',
    title: 'The Power of Intellectual Humility',
    speaker: 'Sangeeta Sindhi Bahl',
    edition: 'TEDx6.0 · Metanoia',
    time: '14:22',
    start: 850,
  },
  {
    id: '0xKkEdv55Q0',
    title: 'Rethinking What We Know',
    speaker: 'TEDxMDIGurgaon',
    edition: 'TEDx6.0 · Highlights',
    time: '18:05',
    start: 0,
  },
  {
    id: '0xKkEdv55Q0',
    title: 'Ideas That Changed Perspectives',
    speaker: 'Multiple Speakers',
    edition: 'TEDx5.0 · The Ripple Effect',
    time: '12:40',
    start: 300,
  },
  {
    id: '0xKkEdv55Q0',
    title: 'Beyond Boundaries — Full Talk',
    speaker: 'TEDxMDIGurgaon',
    edition: 'TEDx3.0 · Beyond Boundaries',
    time: '16:50',
    start: 120,
  },
  {
    id: '0xKkEdv55Q0',
    title: 'The Metanoia Moment',
    speaker: 'TEDxMDIGurgaon',
    edition: 'TEDx6.0 · Closing',
    time: '11:30',
    start: 1200,
  },
];

function VideoCard({ video, index }) {
  const handleClick = () => {
    window.open(`https://youtu.be/${video.id}?t=${video.start}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      className="group shrink-0 w-80 lg:w-96 cursor-pointer"
      onClick={handleClick}
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
        <img
          src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            e.target.src = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
          }}
          loading="lazy"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:bg-ted-red group-hover:border-ted-red"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Play size={18} className="text-white ml-0.5" fill="white" />
          </motion.div>
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 glass rounded-md px-2 py-1">
          <span className="text-white text-xs font-mono">{video.time}</span>
        </div>

        {/* Edition badge */}
        <div className="absolute top-3 left-3 glass rounded-md px-2.5 py-1">
          <span className="text-ted-red text-[10px] font-bold uppercase tracking-wider">{video.edition}</span>
        </div>
      </div>

      {/* Info */}
      <div>
        <h3 className="text-white font-semibold text-base leading-snug group-hover:text-ted-red transition-colors duration-200 mb-1">
          {video.title}
        </h3>
        <p className="text-ted-muted text-sm">{video.speaker}</p>
      </div>
    </motion.div>
  );
}

export default function VideoMemories() {
  const scrollRef = useRef(null);

  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{ background: '#080808' }}
      aria-labelledby="memories-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end gap-6 justify-between">
          <div>
            <FadeIn>
              <SectionLabel className="mb-5">Video Memories</SectionLabel>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2
                id="memories-heading"
                className="font-black text-white leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)', letterSpacing: '-0.04em' }}
              >
                Relive the
                <br />
                <span className="text-ted-red">ideas.</span>
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <p className="body-text max-w-xs">
              TEDx6.0 highlights. Talks that shifted perspectives and sparked new thinking.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="experience-scroll flex gap-5 overflow-x-auto px-6 pb-4 max-w-7xl mx-auto"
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
        {videos.map((video, i) => (
          <VideoCard key={`${video.id}-${i}`} video={video} index={i} />
        ))}
      </div>

      {/* Gradient fade right */}
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#080808] to-transparent pointer-events-none" />
    </section>
  );
}
