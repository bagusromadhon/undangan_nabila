import React from 'react';
import { motion } from 'framer-motion';
import './Timeline.css';

const Timeline = () => {
  const memories = [
    {
      year: 'Langkah Pertama',
      title: 'Momen Manis',
      img: '/timeline_4.jpg',
      desc: 'Waktu berjalan begitu cepat. rasanya baru kemarin melihat langkah pertamanya.'
    },
    {
      year: 'Tumbuh Besar',
      title: 'Momen Manis',
      img: '/timeline_2.jpg',
      desc: 'Kini Nabila tumbuh menjadi anak yang ceria, aktif, dan penuh kasih.'
    },
    {
      year: 'Penuh Syukur',
      title: 'Momen Manis',
      img: '/timeline_3.jpg',
      desc: 'Terima kasih telah menjadi bagian dari perjalanan dan kebahagiaan Nabila.'
    },
    {
      year: 'Harapan Indah',
      title: 'Momen Manis',
      img: '/timeline_1.jpg',
      desc: 'Semoga kebersamaan, tawa, dan kenangan indah yang kita miliki akan terus bertambah di tahun-tahun berikutnya'
    }
  ];

  return (
    <div className="timeline-container glass-card">
      <h2 className="timeline-title">Perjalanan Nabila 🌟</h2>
      <p className="timeline-subtitle">Mengenang momen-momen manis</p>

      <div className="timeline-track">
        {memories.map((mem, index) => (
          <motion.div 
            key={index} 
            className="timeline-item"
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="year-badge">{mem.year}</span>
              <h3>{mem.title}</h3>
              <div className="timeline-img-wrapper">
                <img src={mem.img} alt={mem.title} />
              </div>
              <p>{mem.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
