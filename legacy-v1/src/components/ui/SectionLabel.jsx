import { motion } from 'framer-motion';

export default function SectionLabel({ children, className = '' }) {
  return (
    <motion.span
      className={`section-label ${className}`}
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.span>
  );
}
