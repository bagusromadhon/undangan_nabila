import React from 'react';
import { motion } from 'framer-motion';
import './Slide.css';

const SlideGallery = ({ onPrev, onReset }) => {
  const photos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', alt: 'Birthday Girl 1' },
    { id: 2, src: 'https://images.unsplash.com/photo-1530103043960-ef38714bbc15?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', alt: 'Birthday Girl 2' },
  ];

  return (
    <motion.div 
      className="slide-container"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
    >
      <div className="slide-content glass">
        <h2 className="slide-title-alt">Galeri Nabila 📸</h2>
        
        <div className="gallery-mini">
          {photos.map((photo, index) => (
            <motion.div 
              key={photo.id}
              className="photo-frame-mini"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.2, type: 'spring' }}
              whileHover={{ scale: 1.1, rotate: index % 2 === 0 ? 3 : -3 }}
            >
              <img src={photo.src} alt={photo.alt} />
              <div className="pin-mini">📍</div>
            </motion.div>
          ))}
        </div>

        <p className="closing-text">Sampai jumpa di pesta nanti! Ditunggu kehadirannya ya! 🦄💖</p>

        <div className="button-group">
          <motion.button 
            className="prev-btn" onClick={onPrev}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          >
            ⬅️ Kembali
          </motion.button>
          
          <motion.button 
            className="next-btn" onClick={onReset}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          >
            Tutup 💖
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default SlideGallery;
