import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe2, FileSearch, ArrowRight } from 'lucide-react';
import './NotFound.css';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-background">
        <div className="not-found-glow"></div>
      </div>
      
      <div className="container not-found-content">
        <motion.div 
          className="not-found-error-code"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          404
        </motion.div>
        
        <motion.h1 
          className="not-found-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Lost in <span className="text-gradient">Transit?</span>
        </motion.h1>
        
        <motion.p 
          className="not-found-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          The coordinate you are looking for has shifted out of our network grid. 
          The page might have been removed, renamed, or is temporarily unavailable.
        </motion.p>
        
        <motion.div 
          className="not-found-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Link to="/" className="btn-primary not-found-btn">
            <Globe2 size={18} /> Return to Hub
          </Link>
          <Link to="/services" className="btn-secondary not-found-btn">
            <FileSearch size={18} /> View All Services <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
