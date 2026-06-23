'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="bg-gradient-brand fixed inset-x-0 top-0 z-[60] h-0.5"
    />
  );
}

export default ScrollProgress;
