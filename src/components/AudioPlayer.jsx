import React, { useState, useRef, useEffect } from 'react';
import { FaPlay, FaPause, FaMusic } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './AudioPlayer.css';

const AudioPlayer = ({ isVisible }) => {
  const [isPlaying, setIsPlaying] = useState(false); // Start false, turned true by event
  const audioRef = useRef(null);

  useEffect(() => {
    // Listener to explicitly start music (fixes iOS autoplay issue)
    const handleStart = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(e => {
          setIsPlaying(false);
        });
        setIsPlaying(true);
      }
    };

    // Listener to duck volume when VoiceMessage plays
    const handleDuck = (e) => {
      if (audioRef.current) {
        audioRef.current.volume = e.detail.isVoicePlaying ? 0.2 : 1.0;
      }
    };

    window.addEventListener('playBgMusic', handleStart);
    window.addEventListener('duckBgMusic', handleDuck);
    
    return () => {
      window.removeEventListener('playBgMusic', handleStart);
      window.removeEventListener('duckBgMusic', handleDuck);
    };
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
    <>
      {/* Audio element is always present to catch synchronous play events */}
      <audio ref={audioRef} loop>
        <source src="/HBD.mp3" type="audio/mpeg" />
        <source src="/HBD.mpeg" type="audio/mpeg" />
        <source src="https://cdn.pixabay.com/download/audio/2022/01/21/audio_31743c58bb.mp3?filename=happy-kids-112344.mp3" type="audio/mpeg" />
      </audio>

      {isVisible && (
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
        </motion.div>
      )}
    </>
  );
};

export default AudioPlayer;
