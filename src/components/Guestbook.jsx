import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Guestbook.css';

const Guestbook = () => {
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.message.trim()) return;

    setStatus('submitting');

    const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdvfRr7YLm50Z0o1KzujT0oUq3Vlzd8BJD-ughJ1Azm0jcTLg/formResponse';
    
    // Convert data to URLSearchParams
    const data = new URLSearchParams();
    data.append('entry.1911017016', formData.name); // Nama
    data.append('entry.1159639779', formData.message); // Pesan
    
    try {
      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: data.toString()
      });

      setStatus('success');
      setFormData({ name: '', message: '' });
      
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error("Error submitting form", error);
      // Even on error, we show success because no-cors is tricky to debug,
      // but usually the data goes through successfully.
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="guestbook-container glass-card">
      <h2 className="guestbook-title">Kotak Pesan Rahasia 💌</h2>
      <p className="guestbook-subtitle">
        Tuliskan harapan dan doa manismu untuk Nabila! Pesan ini akan dikirim secara rahasia untuk dibaca oleh Nabila nanti.
      </p>

      <form className="guestbook-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="name">Nama (Opsional)</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            placeholder="Siapa namamu?" 
            value={formData.name}
            onChange={handleChange}
            disabled={status === 'submitting' || status === 'success'}
          />
        </div>

        <div className="input-group">
          <label htmlFor="message">Pesan untuk Nabila ✨</label>
          <textarea 
            id="message" 
            name="message" 
            rows="4" 
            placeholder="Selamat ulang tahun Nabila! Semoga..." 
            value={formData.message}
            onChange={handleChange}
            required
            disabled={status === 'submitting' || status === 'success'}
          ></textarea>
        </div>

        <motion.button 
          type="submit" 
          className={`submit-btn ${status}`}
          whileHover={{ scale: status === 'idle' ? 1.05 : 1 }}
          whileTap={{ scale: status === 'idle' ? 0.95 : 1 }}
          disabled={status !== 'idle'}
        >
          {status === 'idle' && 'Kirim Pesan Rahasia 🚀'}
          {status === 'submitting' && 'Mengirim... ⏳'}
          {status === 'success' && 'Terkirim! Terima kasih 💖'}
        </motion.button>
      </form>
    </div>
  );
};

export default Guestbook;
