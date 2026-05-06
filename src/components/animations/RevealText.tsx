import React from 'react';
import { motion } from 'framer-motion';
import { DURATION, STAGGER } from '../../constants/animations';

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}

const RevealText: React.FC<RevealTextProps> = ({
  text,
  className = '',
  delay = 0,
  staggerDelay = STAGGER.normal,
}) => {
  const words = text.split(' ');

  return (
    <div className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: DURATION.normal,
            delay: delay + index * staggerDelay,
            ease: 'easeInOut',
          }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

export default RevealText;
