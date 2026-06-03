import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './FunFacts.css';

const FunFacts = () => {
  const facts = [
    { id: 1, icon: '🍦', title: 'Kesukaan', desc: 'Es krim rasa strawberry & unicorn!' },
    { id: 2, icon: '🎨', title: 'Hobi', desc: 'Suka banget menggambar dan mewarnai' },
    { id: 3, icon: '🦄', title: 'Cita-cita', desc: 'Ingin punya unicorn sungguhan' },
  ];

  return (
    <div className="funfacts-container glass-card">
      <h2 className="funfacts-title">Fakta Lucu Nabila 🤭</h2>
      <p className="funfacts-subtitle">Ketuk untuk efek gemas!</p>
      
      <div className="facts-grid">
        {facts.map((fact) => (
          <FactCard key={fact.id} fact={fact} />
        ))}
      </div>
    </div>
  );
};

const FactCard = ({ fact }) => {
  const [isWobbling, setIsWobbling] = useState(false);

  return (
    <motion.div 
      className="fact-card"
      onClick={() => setIsWobbling(true)}
      onAnimationComplete={() => setIsWobbling(false)}
      animate={isWobbling ? { rotate: [0, -10, 10, -10, 10, 0], scale: 1.1 } : {}}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="fact-icon">{fact.icon}</div>
      <div className="fact-info">
        <h3>{fact.title}</h3>
        <p>{fact.desc}</p>
      </div>
    </motion.div>
  );
};

export default FunFacts;
