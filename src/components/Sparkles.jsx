import React from 'react';
import './Sparkles.css';

const Sparkles = () => {
  // Generate random sparkles
  const sparkles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${3 + Math.random() * 4}s`,
    size: `${10 + Math.random() * 20}px`
  }));

  return (
    <div className="sparkles-container">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="sparkle-star"
          style={{
            left: sparkle.left,
            animationDelay: sparkle.animationDelay,
            animationDuration: sparkle.animationDuration,
            fontSize: sparkle.size
          }}
        >
          ✨
        </div>
      ))}
    </div>
  );
};

export default Sparkles;
