import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaPause } from 'react-icons/fa';
import './VoiceMessage.css';

const VoiceMessage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const voiceRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) {
      voiceRef.current.pause();
      window.dispatchEvent(new CustomEvent('duckBgMusic', { detail: { isVoicePlaying: false }}));
    } else {
      voiceRef.current.play();
      window.dispatchEvent(new CustomEvent('duckBgMusic', { detail: { isVoicePlaying: true }}));
    }
    setIsPlaying(!isPlaying);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    window.dispatchEvent(new CustomEvent('duckBgMusic', { detail: { isVoicePlaying: false }}));
  };

  return (
    <div className="voice-container glass-card">
      <h2 className="voice-title">Pesan dari Nabila 💌</h2>
      <p className="voice-subtitle">Dengarkan suara cerianya!</p>
      
      <div className="voice-player">
        <motion.button 
          className="voice-play-btn"
          onClick={togglePlay}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isPlaying ? <FaPause /> : <FaPlay />}
        </motion.button>
        
        <div className="voice-wave">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div 
              key={i}
              className="wave-bar"
              animate={isPlaying ? { height: [10, 30 + Math.random() * 20, 10] } : { height: 10 }}
              transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
            />
          ))}
        </div>
      </div>
      <p className="voice-note">"Hai semuanya! Datang ke acaraku ya, kita main sama-sama!"</p>

      {/* Audio Element for Voice Note */}
      <audio 
        ref={voiceRef} 
        src="/HBD2.ogg" 
        onEnded={handleEnded} 
      />
    </div>
  );
};

export default VoiceMessage;
