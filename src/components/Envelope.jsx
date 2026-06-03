import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import './Envelope.css';

const Envelope = ({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    
    // Play background music synchronously on user click to satisfy iOS requirements
    window.dispatchEvent(new CustomEvent('playBgMusic'));
    
    // Massive Confetti effect
    const duration = 4000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 8,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
        colors: ['#ff1493', '#ffb6c1', '#9400d3', '#ffffff', '#ff00ff']
      });
      confetti({
        particleCount: 8,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
        colors: ['#ff1493', '#ffb6c1', '#9400d3', '#ffffff', '#ff00ff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(onOpen, 1000); // Call onOpen to transition to main content
      }
    };
    frame();
  };

  return (
    <div className="envelope-wrapper">
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            className="envelope-container"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.5, opacity: 0, filter: 'blur(20px)' }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.5 }}
            onClick={handleOpen}
          >
            <motion.div 
              className="envelope"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <div className="envelope-flap"></div>
              <div className="envelope-body">
                <div className="envelope-seal">
                  <span>🦄</span>
                </div>
                <h2 className="envelope-text">Ketuk Untuk Buka</h2>
              </div>
            </motion.div>
            
            {/* Floating decorative elements */}
            <motion.div className="floating-star star-1" animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>⭐</motion.div>
            <motion.div className="floating-star star-2" animate={{ y: [0, -30, 0], scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 3 }}>✨</motion.div>
            <motion.div className="floating-star star-3" animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>💖</motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Envelope;
