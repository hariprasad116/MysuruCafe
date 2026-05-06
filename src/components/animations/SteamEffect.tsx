import React from 'react';
import { motion } from 'framer-motion';

const SteamEffect: React.FC = () => {
  const steamVariants = {
    animate: {
      opacity: [0.6, 0, 0],
      y: [-100, -150, -200],
      x: [0, 20, -10],
      scaleY: [1, 1.2, 1],
      scaleX: [1, 0.8, 0.6],
    },
  };

  const steamParticles = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {steamParticles.map((index) => (
        <motion.div
          key={index}
          className="absolute w-16 h-16 rounded-full bg-gradient-to-t from-white/40 to-white/0 blur-2xl"
          style={{
            left: `calc(50% + ${Math.cos(index * Math.PI / 4) * 40}px)`,
            bottom: '20%',
            filter: 'blur(30px)',
          }}
          variants={steamVariants}
          animate="animate"
          transition={{
            duration: 2 + index * 0.2,
            delay: index * 0.15,
            repeat: Infinity,
            repeatDelay: 1,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
};

export default SteamEffect;
