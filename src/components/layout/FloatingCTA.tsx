import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const FloatingCTA: React.FC = () => {
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40 pointer-events-auto"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link
        to="/reserve"
        className="flex items-center gap-2 px-6 py-4 bg-gold text-coffee-dark rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-gold-light group"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        >
          <Calendar size={20} />
        </motion.div>
        <span className="hidden sm:inline">Reserve Table</span>
      </Link>
    </motion.div>
  );
};

export default FloatingCTA;
