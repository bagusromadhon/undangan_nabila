import React from 'react';
import { motion } from 'framer-motion';
import './DosAndDonts.css';

const DosAndDonts = () => {
  const rules = [
    { type: 'do', title: 'Senyum Ceria', icon: '😁', text: 'Bawa senyum terbaikmu!' },
    { type: 'dont', title: 'Bawa Kado', icon: '🎁', text: 'Kehadiranmu sudah cukup bagiku!' },
    { type: 'do', title: 'Siap Difoto', icon: '📸', text: 'Siapkan gaya andalanmu' },
    { type: 'dont', title: 'Baju Hitam', icon: '🖤', text: 'Pesta ceria butuh warna-warni' },
  ];

  return (
    <div className="rules-container glass-card">
      <h2 className="rules-title">Aturan Acara 🎂</h2>
      <p className="rules-subtitle">Harap dibaca demi kelancaran bersama</p>
      
      <div className="rules-grid">
        {rules.map((rule, index) => (
          <motion.div 
            key={index}
            className={`rule-card ${rule.type}`}
            whileHover={{ scale: 1.05 }}
          >
            <div className="rule-header">
              <span className="rule-status">{rule.type === 'do' ? '✅ DO' : '❌ DON\'T'}</span>
              <span className="rule-icon">{rule.icon}</span>
            </div>
            <h3>{rule.title}</h3>
            <p>{rule.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DosAndDonts;
