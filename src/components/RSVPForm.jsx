import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './RSVPForm.css';

const RSVPForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
  };

  return (
    <div className="rsvp-section">
      <motion.div 
        className="rsvp-container glass"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <h2>RSVP Here! 💌</h2>
        <p>Will you join the magical party?</p>
        
        {submitted ? (
          <motion.div 
            className="success-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h3>Yay! See you there! 🦄✨</h3>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="rsvp-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your beautiful name" required />
            </div>
            
            <div className="form-group">
              <label>Are you coming?</label>
              <select required>
                <option value="">Select...</option>
                <option value="yes">Yes, absolutely! 💖</option>
                <option value="no">Sorry, I can't 😢</option>
              </select>
            </div>

            <div className="form-group">
              <label>Special Message (Optional)</label>
              <textarea placeholder="Leave a wish for the birthday girl!" rows="3"></textarea>
            </div>

            <motion.button 
              type="submit" 
              className="submit-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send RSVP ✨
            </motion.button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default RSVPForm;
