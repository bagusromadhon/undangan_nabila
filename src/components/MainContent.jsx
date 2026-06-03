import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import SlideDetail from './SlideDetail';
import AboutNabila from './AboutNabila';
import Timeline from './Timeline';
import Countdown from './Countdown';
import DressCode from './DressCode';
import Rundown from './Rundown';
import Wishlist from './Wishlist';
import VoiceMessage from './VoiceMessage';
import DosAndDonts from './DosAndDonts';
import LiveHearts from './LiveHearts';
import Guestbook from './Guestbook';
import './MainContent.css';

const MainContent = () => {
  // Add a click listener to trigger mini confetti wherever user taps
  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Don't trigger if clicking a button or link
      if (e.target.closest('button') || e.target.closest('a')) return;
      
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      confetti({
        particleCount: 15,
        spread: 30,
        origin: { x, y },
        colors: ['#ff1493', '#ff00ff', '#ffffff', '#ffd700'],
        ticks: 50,
        gravity: 0.5,
        scalar: 0.7
      });
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  return (
    <motion.div 
      className="main-scrolling-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Header Section */}
      <section className="section-header">
        <motion.div 
          className="unicorn-icon-huge"
          animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          🦄
        </motion.div>
        <motion.h1 
          className="main-title"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', bounce: 0.5 }}
        >
          Hai Semuanya! 👋
        </motion.h1>
        <p className="main-subtitle">
          Aku <strong>Nabila Nur Ramadhani</strong>,<br/><br/>
          Momen spesialku tidak akan terasa lengkap dan bermakna tanpa tawa dan senyum ceria kalian. Yuk, kumpul bersama dan ciptakan kenangan indah! ✨
        </p>
      </section>

      {/* Voice Message */}
      <section className="section-voice">
        <VoiceMessage />
      </section>



      {/* Countdown Timer */}
      <section className="section-countdown">
        <Countdown targetDate="2026-06-06T18:30:00" />
      </section>

      {/* About Nabila */}
      <section className="section-about">
        <AboutNabila />
      </section>

      {/* Memory Lane / Timeline */}
      <section className="section-timeline">
        <Timeline />
      </section>

      {/* Detail Acara & Maps */}
      <section className="section-details">
        <SlideDetail />
      </section>

      {/* Rundown */}
      <section className="section-rundown">
        <Rundown />
      </section>

      {/* Dress Code */}
      <section className="section-dresscode">
        <DressCode />
      </section>
      
      {/* Do's and Don'ts */}
      <section className="section-rules">
        <DosAndDonts />
      </section>
      
      {/* Wishlist */}
      <section className="section-wishlist">
        <Wishlist />
      </section>

      {/* Guestbook / Secret Messages */}
      <section className="section-guestbook">
        <Guestbook />
      </section>

      {/* Love Button at the very end */}
      <section className="section-love">
        <LiveHearts />
      </section>

      {/* Footer */}
      <footer className="main-footer">
        <h2>Sampai Jumpa di Acara Nanti! 🦄✨</h2>
        <p>Ditunggu kedatangannya ya!</p>
      </footer>
    </motion.div>
  );
};

export default MainContent;
