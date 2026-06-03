import React from 'react';
import { motion } from 'framer-motion';
import './SlideDetail.css'; // Let's use its own CSS now

const SlideDetail = () => {
  return (
    <div className="slidedetail-wrapper glass-card">
      <motion.h2 
        className="slidedetail-title"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        Waktu & Tempat ⏰
      </motion.h2>

      <div className="slidedetail-cards">
        <motion.div className="s-card" whileHover={{ scale: 1.05, rotate: -2 }}>
          <span className="icon">📅</span>
          <h3>Tanggal</h3>
          <p>6 Juni 2026</p>
        </motion.div>

        <motion.div className="s-card" whileHover={{ scale: 1.05, rotate: 2 }}>
          <span className="icon">🕒</span>
          <h3>Jam</h3>
          <p>18.30 WIB</p>
        </motion.div>

        <motion.div className="s-card s-highlight" whileHover={{ scale: 1.05 }}>
          <span className="icon">📍</span>
          <h3>Lokasi</h3>
          <p><strong>McD Darmo</strong></p>
          <p className="small">Jl. Raya Darmo, Surabaya</p>
          
          <motion.a 
            href="https://maps.google.com/?q=McDonald's+Darmo+Surabaya" 
            target="_blank" 
            rel="noopener noreferrer"
            className="s-map-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🗺️ Buka di Google Maps
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
};

export default SlideDetail;
