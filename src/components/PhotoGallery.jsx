import React from 'react';
import { motion } from 'framer-motion';
import './PhotoGallery.css';

const PhotoGallery = () => {
  // Placeholders for photos that the user can replace later
  const photos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', alt: 'Birthday Girl 1' },
    { id: 2, src: 'https://images.unsplash.com/photo-1530103043960-ef38714bbc15?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', alt: 'Birthday Girl 2' },
    { id: 3, src: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', alt: 'Birthday Girl 3' },
    { id: 4, src: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', alt: 'Birthday Girl 4' },
  ];

  return (
    <div className="gallery-section">
      <motion.h2 
        className="gallery-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        My Magical Moments 📸
      </motion.h2>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <motion.div 
            key={photo.id}
            className="photo-frame"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
          >
            <div className="photo-inner">
              <img src={photo.src} alt={photo.alt} />
            </div>
            <div className="pin">📍</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PhotoGallery;
