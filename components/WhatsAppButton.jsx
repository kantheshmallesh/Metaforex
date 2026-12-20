import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const handleChatToggle = (e) => {
            // e.detail is true if chatbot is open, so we hide Whatsapp
            setIsVisible(!e.detail);
        };
        window.addEventListener('chatbotToggle', handleChatToggle);
        return () => window.removeEventListener('chatbotToggle', handleChatToggle);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.a
                    href="https://wa.me/919845357630?text=Hi%20Meta%20Forex!%20I%20am%20looking%20for%20assistance%20with%20currency%20exchange%20and%20travel.%20Can%20you%20help?"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact Meta Forex on WhatsApp"
                    title="Contact via WhatsApp"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    className="whatsapp-float-btn"
                    whileHover={{ scale: 1.1, boxShadow: '0 6px 16px rgba(37, 211, 102, 0.6)' }}
                    whileTap={{ scale: 0.95 }}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ width: '32px', height: '32px' }}
                    >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                </motion.a>
            )}
        </AnimatePresence>
    );
};

export default WhatsAppButton;
