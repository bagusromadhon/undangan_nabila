import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import './PoppingBubbles.css';

const PoppingBubbles = () => {
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    // Generate new bubbles periodically
    const interval = setInterval(() => {
      if (bubbles.length < 8) {
        const newBubble = {
          id: Date.now() + Math.random(),
          x: Math.random() * 90 + 5, // 5% to 95% width
          size: Math.random() * 30 + 20, // 20px to 50px
          duration: Math.random() * 5 + 5, // 5s to 10s
        };
        setBubbles(prev => [...prev, newBubble]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [bubbles.length]);

  const handlePop = (id, e) => {
    // Pop effect!
    const rect = e.target.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 8,
      spread: 30,
      origin: { x, y },
      colors: ['#ffffff', '#ffb6c1', '#87cefa'],
      ticks: 30,
      gravity: 0.2,
      scalar: 0.5,
      shapes: ['star']
    });

    setBubbles(prev => prev.filter(b => b.id !== id));
  };

  return (
    <div className="bubbles-container">
      <AnimatePresence>
        {bubbles.map(bubble => (
          <motion.div
            key={bubble.id}
            className="bubble"
            style={{ 
              left: `${bubble.x}%`,
              width: bubble.size,
              height: bubble.size
            }}
            initial={{ y: '100vh', opacity: 0, scale: 0.5 }}
            animate={{ y: '-10vh', opacity: 0.8, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: bubble.duration, ease: "linear" }}
            onAnimationComplete={() => setBubbles(prev => prev.filter(b => b.id !== bubble.id))}
            onClick={(e) => handlePop(bubble.id, e)}
            whileHover={{ scale: 1.1 }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default PoppingBubbles;
