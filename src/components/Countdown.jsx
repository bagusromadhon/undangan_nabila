import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Countdown.css';

const Countdown = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        Hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
        Jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
        Menit: Math.floor((difference / 1000 / 60) % 60),
        Detik: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { Hari: 0, Jam: 0, Menit: 0, Detik: 0 };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = [];

  Object.keys(timeLeft).forEach((interval) => {
    timerComponents.push(
      <div className="time-box" key={interval}>
        <motion.div 
          className="time-value"
          key={timeLeft[interval]} // This makes it animate on change
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {timeLeft[interval] < 10 ? `0${timeLeft[interval]}` : timeLeft[interval]}
        </motion.div>
        <div className="time-label">{interval}</div>
      </div>
    );
  });

  return (
    <div className="countdown-container glass-card">
      <h2 className="countdown-title">Menuju Hari Bahagia ✨</h2>
      <div className="timer-wrapper">
        {timerComponents.length ? timerComponents : <span>Acara Sedang Berlangsung! 🎉</span>}
      </div>
    </div>
  );
};

export default Countdown;
