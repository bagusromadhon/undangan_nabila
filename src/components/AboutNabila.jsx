import React from 'react';
import { motion } from 'framer-motion';
import './AboutNabila.css';

const AboutNabila = () => {
  return (
    <div className="about-container glass-card">
      <h2 className="about-title">Tentang Aku 🌷✨</h2>
      
      <div className="about-content">
        <motion.div 
          className="about-image-wrapper"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <img src="/nabila_family.jpg" alt="Keluarga Nabila" className="about-image" />
          <div className="photo-pin">📍</div>
        </motion.div>

        <motion.div 
          className="about-text-box"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p>
            "Halo teman-teman! 🌷✨ Perkenalkan, namaku <strong>Nabila Nur Ramadhani</strong>. 
            Aku lahir pada 6 Juni 2017 dan tepat hari ini aku genap berusia 9 tahun. 
            Aku adalah anak bungsu yang memiliki dua kakak laki-laki dan satu kakak perempuan."
          </p>
          <p>
            "Hobiku adalah menari, <em>dance</em>, dan bermain sepatu roda, bahkan aku sangat senang mengikuti berbagai lomba tari karena bagiku menari adalah kegiatan yang seru dan menyenangkan. 💃🛼✨"
          </p>
          <p>
            "Di hari spesial ini, aku ingin berbagi kebahagiaan dan merayakan ulang tahunku bersama orang-orang tersayang. Terima kasih sudah menjadi bagian dari momen istimewaku. Sampai jumpa di acara ulang tahunku! 🎂🎉💖"
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutNabila;
