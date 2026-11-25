import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './ui/SectionLabel';
import { FadeIn } from './ui/AnimatedText';

const NODES = [
  { id: 0, label: 'IDEAS', x: 0.5, y: 0.5, radius: 42, isCenter: true },
  { id: 1, label: 'Innovation', x: 0.2, y: 0.2, radius: 28 },
  { id: 2, label: 'Empathy', x: 0.78, y: 0.22, radius: 26 },
  { id: 3, label: 'Action', x: 0.15, y: 0.65, radius: 30 },
  { id: 4, label: 'Leadership', x: 0.82, y: 0.68, radius: 27 },
  { id: 5, label: 'Purpose', x: 0.38, y: 0.82, radius: 25 },
  { id: 6, label: 'Impact', x: 0.65, y: 0.84, radius: 32 },
];

const EDGES = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 2], [1, 3], [3, 5], [2, 4], [4, 6], [5, 6],
];

export default function NetworkViz() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');

    let animId;
    let t = 0;

    const getPos = (node) => {
      const w = canvas.width;
      const h = canvas.height;
      const floatY = node.isCenter ? 0 : Math.sin(t * 0.012 + node.id * 1.3) * 6;
      const floatX = node.isCenter ? 0 : Math.cos(t * 0.009 + node.id * 0.9) * 4;
      return {
        x: node.x * w + floatX,
        y: node.y * h + floatY,
      };
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const positions = NODES.map(getPos);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Draw edges
      EDGES.forEach(([a, b]) => {
        const pa = positions[a];
        const pb = positions[b];
        const nearMouse =
          Math.hypot(mx - (pa.x + pb.x) / 2, my - (pa.y + pb.y) / 2) < 80;
        const isCenter = a === 0 || b === 0;

        const alpha = nearMouse ? 0.4 : isCenter ? 0.12 : 0.06;
        const color = nearMouse
          ? `rgba(235,0,40,${alpha})`
          : `rgba(255,255,255,${alpha})`;

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = nearMouse ? 1.5 : 0.8;
        ctx.stroke();
      });

      // Draw nodes
      NODES.forEach((node, i) => {
        const { x, y } = positions[i];
        const nearMouse = Math.hypot(mx - x, my - y) < node.radius + 20;
        const pulse = 1 + Math.sin(t * 0.03 + i * 0.8) * 0.06;
        const r = node.radius * (nearMouse ? 1.12 : 1) * pulse;

        // Outer ring
        ctx.beginPath();
        ctx.arc(x, y, r + 8, 0, Math.PI * 2);
        ctx.strokeStyle = nearMouse
          ? `rgba(235,0,40,0.2)`
          : `rgba(255,255,255,0.04)`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Fill
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        if (node.isCenter) {
          const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
          grad.addColorStop(0, 'rgba(235,0,40,0.9)');
          grad.addColorStop(1, 'rgba(200,0,25,0.7)');
          ctx.fillStyle = grad;
        } else {
          ctx.fillStyle = nearMouse
            ? 'rgba(235,0,40,0.15)'
            : 'rgba(255,255,255,0.04)';
        }
        ctx.fill();

        // Border
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.strokeStyle = nearMouse
          ? 'rgba(235,0,40,0.6)'
          : node.isCenter
          ? 'rgba(235,0,40,0.5)'
          : 'rgba(255,255,255,0.1)';
        ctx.lineWidth = node.isCenter ? 1.5 : 1;
        ctx.stroke();

        // Label
        ctx.fillStyle = node.isCenter
          ? '#ffffff'
          : nearMouse
          ? '#ffffff'
          : 'rgba(255,255,255,0.55)';
        ctx.font = `${node.isCenter ? '700' : '600'} ${node.isCenter ? '13px' : '11px'} Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.label, x, y);
      });

      t++;
      animId = requestAnimationFrame(draw);
    };

    draw();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{ background: '#080808' }}
      aria-labelledby="network-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <FadeIn>
            <SectionLabel className="mb-5 justify-center">Ideas to Impact</SectionLabel>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              id="network-heading"
              className="font-black text-white leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', letterSpacing: '-0.04em' }}
            >
              Watch ideas
              <br />
              <span className="text-ted-red">connect and spread.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="body-text mt-5 max-w-lg mx-auto">
              Move your cursor across the network. Every node is a domain. Every connection is a possibility.
            </p>
          </FadeIn>
        </div>

        <motion.div
          ref={containerRef}
          className="relative rounded-3xl glass overflow-hidden"
          style={{ height: '460px' }}
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Subtle bg gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, rgba(235,0,40,0.04) 0%, transparent 70%)',
            }}
          />
          <canvas ref={canvasRef} className="w-full h-full" aria-hidden="true" />
          <p className="absolute bottom-4 right-5 text-ted-muted text-xs">
            Interactive — hover to explore
          </p>
        </motion.div>
      </div>
    </section>
  );
}
