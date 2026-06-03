import React from 'react';
import { motion } from 'framer-motion';
import './Decorations.css';

const Decorations = () => {
  // Elements to float around: Unicorns, Clouds, Rainbows, Balloons, Stars
  const items = ['🦄', '☁️', '🌈', '🎈', '🍭', '🎀', '💖', '☁️', '🦄', '🎀'];

  return (
    <div className="decorations-container">
      {items.map((item, index) => {
        const randomX = Math.random() * 100;
        const randomDelay = Math.random() * 5;
        const randomDuration = 10 + Math.random() * 15;
        const randomSize = 30 + Math.random() * 50;

        return (
          <motion.div
            key={index}
            className="floating-deco"
            initial={{ y: '120vh', x: `${randomX}vw` }}
            animate={{ 
              y: '-20vh', 
              x: [`${randomX}vw`, `${randomX + 10}vw`, `${randomX - 10}vw`, `${randomX}vw`],
              rotate: [0, 15, -15, 0]
            }}
            transition={{
              y: {
                duration: randomDuration,
                repeat: Infinity,
                ease: "linear",
                delay: randomDelay
              },
              x: {
                duration: randomDuration / 2,
                repeat: Infinity,
                ease: "easeInOut"
              },
              rotate: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            style={{ fontSize: `${randomSize}px`, zIndex: index % 2 === 0 ? 1 : 15 }}
          >
            {item}
          </motion.div>
        );
      })}
    </div>
  );
};

export default Decorations;
