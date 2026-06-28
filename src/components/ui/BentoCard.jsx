import { motion, useReducedMotion } from 'framer-motion';
import GlassCard from './GlassCard';

function BentoCard({
  children,
  className = '',
  gridSpan = '',
  as = 'article',
  hover = true,
}) {
  const prefersReducedMotion = useReducedMotion();

  const cardClassName = ['bento-card', gridSpan, className].filter(Boolean).join(' ');

  if (!hover || prefersReducedMotion) {
    return (
      <GlassCard as={as} className={cardClassName}>
        {children}
      </GlassCard>
    );
  }

  return (
    <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
      <GlassCard as={as} className={cardClassName}>
        {children}
      </GlassCard>
    </motion.div>
  );
}

export default BentoCard;
