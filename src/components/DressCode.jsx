import React from 'react';
import { motion } from 'framer-motion';
import './DressCode.css';

const DressCode = () => {
  return (
    <div className="dresscode-container glass-card">
      <h2 className="dresscode-title">👗 Dress Code 👔</h2>
      <p className="dresscode-subtitle">Biar fotonya makin kece, yuk pakai baju warna ceria!</p>
      
      <div className="clothes-showcase">
        {/* DO: Colorful clothes */}
        <div className="showcase-item">
          <div className="illustration-wrapper">
            <motion.img 
              src="/colorful_kid.png" 
              alt="Anak memakai baju ceria" 
              className="dress-illustration"
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            />
          </div>
          <p className="status-yes">✅ BOLEH BANGET</p>
          <span className="small-text">Baju Warna Ceria / Pink / Pastel</span>
        </div>

        {/* DON'T: Black clothes */}
        <div className="showcase-item donot-item">
          <div className="illustration-wrapper donot-wrapper">
            <motion.img 
              src="/black_shirt_kid.png" 
              alt="Anak memakai baju hitam" 
              className="dress-illustration grayscale-kid"
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 1 }}
            />
            <div className="cross-mark">❌</div>
          </div>
          <p className="status-no">🚫 JANGAN YA</p>
          <span className="small-text">Baju Hitam / Gelap</span>
        </div>
      </div>
    </div>
  );
};

export default DressCode;
