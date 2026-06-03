import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LiveHearts.css';

const LiveHearts = () => {
  const [flyingHearts, setFlyingHearts] = useState([]);

  const handleBlast = () => {
    // Generate multiple hearts per click
    const newHearts = Array.from({ length: 5 }).map(() => ({
      id: Date.now() + Math.random(),
      x: (Math.random() - 0.5) * 100, // random spread
      duration: Math.random() * 2 + 1.5,
      scale: Math.random() * 0.5 + 0.8
    }));

    setFlyingHearts(prev => [...prev, ...newHearts]);

    setTimeout(() => {
      setFlyingHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
    }, 3000);
  };

  return (
    <div className="live-hearts-container">
      <AnimatePresence>
        {flyingHearts.map(heart => (
          <motion.div
            key={heart.id}
            className="flying-heart"
            initial={{ opacity: 1, y: 0, x: 0, scale: heart.scale }}
            animate={{ opacity: 0, y: -200 - Math.random() * 100, x: heart.x }}
            exit={{ opacity: 0 }}
            transition={{ duration: heart.duration, ease: "easeOut" }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.button 
        className="btn-blast"
        onClick={handleBlast}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <span className="btn-icon">💌</span> Kirim Cinta!
      </motion.button>
      <p className="blast-hint">Tekan berkali-kali!</p>
    </div>
  );
};

export default LiveHearts;
