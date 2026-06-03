import React from 'react';
import { motion } from 'framer-motion';
import './Rundown.css';

const Rundown = () => {
  return (
    <div className="rundown-container glass-card strict-time-card">
      <h2 className="rundown-title">Peringatan Penting! ⏰</h2>
      <div className="time-warning-content">
        <motion.div 
          className="warning-icon"
          animate={{ scale: [1, 1.2, 1], rotate: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          🚨
        </motion.div>
        <p className="warning-text">
          Acara akan dimulai tepat pada pukul <strong>18.30 WIB (Setengah 7 Malam)</strong>.
        </p>
        <p className="warning-subtext">
          Mohon datang tepat waktu ya teman-teman, karena keajaiban tidak akan menunggu! ✨
          <br/><br/>
          <strong>NO NGARET! ❌</strong>
        </p>
      </div>
    </div>
  );
};

export default Rundown;
