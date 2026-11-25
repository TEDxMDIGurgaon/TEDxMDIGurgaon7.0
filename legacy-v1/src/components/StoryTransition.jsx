import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  { phrase: '"I was wrong."', sub: 'The beginning of wisdom.', color: 'rgba(255,255,255,0.4)' },
  { phrase: '"I can do better."', sub: 'The turning point.', color: 'rgba(255,255,255,0.65)' },
  { phrase: '"I took action."', sub: 'The defining moment.', color: 'rgba(255,255,255,0.85)' },
  { phrase: '"I created impact."', sub: 'The conscious future.', color: '#EB0028' },
];

const N = steps.length;

function getKeyframes(index) {
  const seg = 1 / N;
  const start = index * seg;
  const end = (index + 1) * seg;
  const f = 0.03;
  const isFirst = index === 0;
  const isLast = index === N - 1;

  return {
    opacityInput: isFirst ? [start, end - f, end] : [start, start + f, end - f, end],
    opacityOutput: isFirst ? [1, 1, isLast ? 1 : 0] : [0, 1, 1, isLast ? 1 : 0],
    yInput: isFirst ? [start, end - f, end] : [start, start + f, end - f, end],
    yOutput: isFirst ? [0, 0, isLast ? 0 : -25] : [30, 0, 0, isLast ? 0 : -25],
  };
}

function StepSlide({ phrase, sub, color, progress, index }) {
  const kf = getKeyframes(index);
  const opacity = useTransform(progress, kf.opacityInput, kf.opacityOutput);
  const y = useTransform(progress, kf.yInput, kf.yOutput);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      style={{ opacity, y }}
    >
      <p
        className="font-black leading-none"
        style={{ fontSize: 'clamp(2.5rem, 7vw, 7rem)', letterSpacing: '-0.03em', color, fontStyle: 'italic' }}
      >
        {phrase}
      </p>
      <p className="mt-4 text-ted-secondary text-sm lg:text-base tracking-widest uppercase font-medium">
        {sub}
      </p>
    </motion.div>
  );
}

function StepDot({ index, progress }) {
  const start = index / N;
  const end = (index + 1) / N;
  const [active, setActive] = useState(index === 0);

  useEffect(() => {
    return progress.on('change', (v) => setActive(v >= start && v < end));
  }, [progress, start, end]);

  return (
    <div
      className="w-1.5 h-1.5 rounded-full transition-all duration-300"
      style={{ background: active ? '#EB0028' : 'rgba(255,255,255,0.2)' }}
    />
  );
}

export default function StoryTransition() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // 38vh × 4 = 152vh total → 52vh of sticky scroll → ~13vh per phrase (fast & cinematic)
  return (
    <section
      id="story"
      ref={containerRef}
      className="relative"
      style={{ height: `${N * 38}vh` }}
      aria-label="Story transition"
    >
      <div
        className="sticky top-0 h-screen overflow-hidden flex items-center justify-center"
        style={{ background: '#080808' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(235,0,40,0.06) 0%, transparent 65%)' }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="absolute top-8 right-8 flex gap-2" aria-hidden="true">
          {steps.map((_, i) => (
            <StepDot key={i} index={i} progress={scrollYProgress} />
          ))}
        </div>

        <div className="relative w-full max-w-5xl mx-auto h-screen">
          {steps.map((step, i) => (
            <StepSlide key={i} {...step} index={i} progress={scrollYProgress} />
          ))}
        </div>

        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <p className="section-label">TEDxMDIGurgaon · The Journey</p>
        </div>
      </div>
    </section>
  );
}
