import React from 'react';
import { motion } from 'framer-motion';
import './Slide.css'; // Common slide styles

const SlideIntro = ({ onNext }) => {
  return (
    <motion.div 
      className="slide-container"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
    >
      <div className="slide-content glass">
        <motion.div 
          className="unicorn-icon-large"
          animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          🦄
        </motion.div>
        <motion.h1 
          className="slide-title"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          Hai Semuanya! 👋
        </motion.h1>
        <p className="slide-text">
          Aku <strong>Nabila Nur Ramadhani</strong>,<br/>
          mengundang teman-teman semua ke pesta ulang tahunku yang penuh keajaiban! ✨
        </p>
        
        <motion.button 
          className="next-btn"
          onClick={onNext}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ boxShadow: ["0px 0px 0px rgba(255,20,147,0)", "0px 0px 20px rgba(255,20,147,0.8)", "0px 0px 0px rgba(255,20,147,0)"] }}
          transition={{ boxShadow: { repeat: Infinity, duration: 2 } }}
        >
          Kapan Acaranya? ➡️
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SlideIntro;
