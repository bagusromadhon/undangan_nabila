import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './MagicTrail.css';

const MagicTrail = () => {
  const [trails, setTrails] = useState([]);

  useEffect(() => {
    let lastTime = 0;

    const handleMove = (e) => {
      const now = Date.now();
      if (now - lastTime < 50) return; // Throttle to every 50ms
      lastTime = now;

      let x, y;
      if (e.touches && e.touches.length > 0) {
        x = e.touches[0].clientX;
        y = e.touches[0].clientY;
      } else {
        x = e.clientX;
        y = e.clientY;
      }

      const newTrail = {
        id: Date.now() + Math.random(),
        x,
        y,
        size: Math.random() * 10 + 5,
        rot: Math.random() * 360
      };

      setTrails(prev => [...prev, newTrail]);

      setTimeout(() => {
        setTrails(prev => prev.filter(t => t.id !== newTrail.id));
      }, 800); // Remove after 800ms
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, []);

  return (
    <div className="magic-trail-container">
      <AnimatePresence>
        {trails.map(trail => (
          <motion.div
            key={trail.id}
            className="trail-star"
            style={{ left: trail.x, top: trail.y, width: trail.size, height: trail.size }}
            initial={{ opacity: 1, scale: 1, rotate: trail.rot }}
            animate={{ opacity: 0, scale: 0, rotate: trail.rot + 90, y: 20 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            ✨
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MagicTrail;
