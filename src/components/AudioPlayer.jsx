import React, { useState, useRef, useEffect } from 'react';
import { FaPlay, FaPause, FaMusic } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './AudioPlayer.css';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(true); // Auto-play if allowed
  const audioRef = useRef(null);

  useEffect(() => {
    // Try to auto-play on mount
    if (audioRef.current) {
      audioRef.current.play().catch(e => {
        // Autoplay was prevented by browser policy
        setIsPlaying(false);
      });
    }

    // Listener to duck volume when VoiceMessage plays
    const handleDuck = (e) => {
      if (audioRef.current) {
        audioRef.current.volume = e.detail.isVoicePlaying ? 0.2 : 1.0;
      }
    };

    window.addEventListener('duckBgMusic', handleDuck);
    return () => window.removeEventListener('duckBgMusic', handleDuck);
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div 
      className="audio-player-container"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2 }}
    >
      <div className="audio-control glass" onClick={togglePlay}>
        <motion.div 
          className="music-icon"
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        >
          <FaMusic />
        </motion.div>
        <span className="play-btn">
          {isPlaying ? <FaPause /> : <FaPlay />}
        </span>
      </div>
      
      {/* 
        Sistem pemutar musik untuk lagu latar (Background Music)
      */}
      <audio ref={audioRef} loop>
        {/* Prioritas 1: File bernama HBD.mp3 */}
        <source src="/HBD.mp3" type="audio/mpeg" />
        
        {/* Prioritas 2: File bernama HBD.mpeg (berjaga-jaga jika formatnya .mpeg) */}
        <source src="/HBD.mpeg" type="audio/mpeg" />
        
        {/* Lagu default dari internet jika file lokal tidak ditemukan */}
        <source src="https://cdn.pixabay.com/download/audio/2022/01/21/audio_31743c58bb.mp3?filename=happy-kids-112344.mp3" type="audio/mpeg" />
      </audio>
    </motion.div>
  );
};

export default AudioPlayer;
