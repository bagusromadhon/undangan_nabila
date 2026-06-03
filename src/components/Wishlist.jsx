import React from 'react';
import { motion } from 'framer-motion';
import './Wishlist.css';

const Wishlist = () => {
  return (
    <div className="wishlist-container glass-card nogift-card">
      <h2 className="wishlist-title">No Gifts Please! 🚫🎁</h2>
      <div className="nogift-content">
        <motion.div 
          className="nogift-icon"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          🙏
        </motion.div>
        <p className="nogift-text">
          Tamu undangan <strong>tidak diperkenankan membawa kado atau pemberian dalam bentuk apapun.</strong>
        </p>
        <p className="nogift-subtext">
          Bagiku, kehadiran dan doa tulus teman-teman di hari spesialku sudah menjadi kado yang paling indah dan tak ternilai harganya! 💖
        </p>
      </div>
    </div>
  );
};

export default Wishlist;
