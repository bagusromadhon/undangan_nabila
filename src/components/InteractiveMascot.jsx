import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './InteractiveMascot.css';

const InteractiveMascot = () => {
  const [particles, setParticles] = useState([]);

  const spawnParticles = (e, icon) => {
    const rect = e.target.getBoundingClientRect();
    const newParticles = Array.from({ length: 3 }).map(() => ({
      id: Date.now() + Math.random(),
      x: rect.left + rect.width / 2 + (Math.random() - 0.5) * 50,
      y: rect.top - 30 - Math.random() * 30,
      icon
    }));
    
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1000);
  };

  return (
    <div className="mascot-global-container">
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="mascot-particle"
            style={{ left: p.x, top: p.y }}
            initial={{ opacity: 1, scale: 0.5, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -50 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {p.icon}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Flying Fairy */}
      <motion.div 
        className="mascot-character flying-fairy"
        onClick={(e) => spawnParticles(e, '✨')}
        animate={{ 
          x: ['-20vw', '120vw'],
          y: [20, -20, 20]
        }}
        transition={{ 
          x: { repeat: Infinity, duration: 15, ease: "linear" },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
        }}
        whileTap={{ scale: 1.2 }}
      >
        🧚‍♀️
      </motion.div>

      {/* Walking Unicorn */}
      <motion.div 
        className="mascot-character walking-unicorn"
        onClick={(e) => spawnParticles(e, '💖')}
        animate={{ 
          x: ['120vw', '-20vw'],
          rotateY: [180, 180] // Face left
        }}
        transition={{ 
          x: { repeat: Infinity, duration: 20, ease: "linear" }
        }}
        whileTap={{ scale: 1.2 }}
      >
        🦄
      </motion.div>
      
      {/* Hopping Bunny */}
      <motion.div 
        className="mascot-character hopping-bunny"
        onClick={(e) => spawnParticles(e, '🥕')}
        animate={{ 
          x: ['-20vw', '120vw'],
          y: [0, -30, 0, -30, 0]
        }}
        transition={{ 
          x: { repeat: Infinity, duration: 25, ease: "linear", delay: 2 },
          y: { repeat: Infinity, duration: 1.5, ease: "easeOut" }
        }}
        whileTap={{ scale: 1.2 }}
      >
        🐰
      </motion.div>
    </div>
  );
};

export default InteractiveMascot;
