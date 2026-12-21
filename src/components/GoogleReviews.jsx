import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck2, MessageCircle } from 'lucide-react';
import './GoogleReviews.css';

const POINTS = [
  { icon: MessageCircle, title: 'Quote before you visit', text: 'Message us on WhatsApp with the currency, amount and purpose. We confirm the dealing rate, fees and documents before you travel to the counter.' },
  { icon: FileCheck2, title: 'Documents checked first', text: 'PAN, passport, visa, admission or invoice requirements are checked upfront so student, family and corporate transfers do not stall later.' },
  { icon: ShieldCheck, title: 'Local counter, clear paperwork', text: 'Visit us at N.R. Colony, Basavanagudi, Bengaluru 560004. Open Monday to Saturday 9:30am to 7:30pm and Sunday 10:30am to 2:00pm.' },
];

const GoogleReviews = () => (
  <section className="google-reviews-section">
    <div className="container">
      <motion.div className="gr-header" initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="gr-badge"><ShieldCheck size={16} /> How Meta Forex works</div>
        <h2>Clear rates. <span className="text-gradient">Clear documents.</span></h2>
        <p>No surprise charges added at the end. Confirm the full cost and paperwork first, then transact.</p>
      </motion.div>
      <div className="gr-grid">
        {POINTS.map((point, idx) => (
          <motion.div key={point.title} className="gr-card glass-panel" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} viewport={{ once: true, margin: '-50px' }}>
            <point.icon size={32} className="gr-quote-icon" />
            <h3>{point.title}</h3>
            <p className="gr-text">{point.text}</p>
          </motion.div>
        ))}
      </div>
      <motion.div className="gr-footer" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <a href="https://wa.me/919845357630?text=Hi%20Meta%20Forex%2C%20please%20share%20today%27s%20rate%20and%20documents%20needed." target="_blank" rel="noopener noreferrer" className="btn-secondary">
          Get today&apos;s rate on WhatsApp
        </a>
      </motion.div>
    </div>
  </section>
);
export default GoogleReviews;
