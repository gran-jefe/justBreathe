'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import BreathCircle from '@/components/ui/BreathCircle';
import Button from '@/components/ui/Button';
import { WHATSAPP_URL } from '@/lib/config';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="hero" className="min-h-screen bg-brand-bg flex items-center justify-center pt-20 pb-10 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <BreathCircle size={420} />
      </div>

      <motion.div
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-brand-text mb-6"
        >
          You are doing so much.{' '}
          <span className="block">It is okay to breathe.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-brand-icon mb-8 max-w-2xl mx-auto"
        >
          A safe, anonymous space for Nigerian students navigating anxiety, burnout, and the
          pressure of university life.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto">Talk to K</Button>
          </a>
          <a href="#offer" className="w-full sm:w-auto">
            <Button variant="outlined" className="w-full sm:w-auto">
              See what I offer
            </Button>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6 text-brand-icon" />
      </motion.div>
    </section>
  );
}
