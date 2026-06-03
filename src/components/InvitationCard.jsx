import React from 'react';
import { motion } from 'framer-motion';
import './InvitationCard.css';

const InvitationCard = () => {
  return (
    <div className="invitation-container">
      <motion.div 
        className="invitation-glass glass"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <motion.div 
          className="header-section"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <span className="unicorn-icon">🦄</span>
          <h1>You're Invited!</h1>
          <p className="subtitle">To a magical birthday celebration</p>
        </motion.div>

        <div className="details-section">
          <motion.div 
            className="detail-item"
            whileHover={{ scale: 1.05 }}
          >
            <h3>For</h3>
            <h2>[Sister's Name]</h2>
            <p>Turning [Age]!</p>
          </motion.div>

          <motion.div 
            className="detail-item"
            whileHover={{ scale: 1.05 }}
          >
            <h3>When</h3>
            <p><strong>Date:</strong> [Event Date]</p>
            <p><strong>Time:</strong> [Event Time]</p>
          </motion.div>

          <motion.div 
            className="detail-item"
            whileHover={{ scale: 1.05 }}
          >
            <h3>Where</h3>
            <p><strong>Location:</strong> [Event Location]</p>
            <p className="small-text">[Address or link to maps]</p>
          </motion.div>
        </div>

        <motion.div 
          className="dress-code"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>✨ <strong>Dress Code:</strong> Colorful & Magical! ✨</p>
        </motion.div>
      </motion.div>
      
      {/* Decorative background blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
    </div>
  );
};

export default InvitationCard;
