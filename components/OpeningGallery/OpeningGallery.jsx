import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Clock, UploadCloud, X, Image as ImageIcon } from 'lucide-react';
import './OpeningGallery.css';

import logoIcon from '../../assets/logo-icon.png';
import logoText from '../../assets/logo-text.png';

const OpeningGallery = () => {
    const fileInputRef = useRef(null);
    const [images, setImages] = useState([]);

    // Initialize from LocalStorage
    useEffect(() => {
        const savedImages = localStorage.getItem('opening_gallery_images');
        if (savedImages) {
            try {
                setImages(JSON.parse(savedImages));
            } catch (e) {
                console.error("Failed to parse gallery images", e);
            }
        }
    }, []);

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        // Convert files to Base64 to persist via localStorage
        const readers = files.map(file => {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (event) => resolve(event.target.result);
                reader.onerror = (error) => reject(error);
                reader.readAsDataURL(file);
            });
        });

        Promise.all(readers).then(base64Images => {
            const newImages = [...images, ...base64Images];
            setImages(newImages);
            localStorage.setItem('opening_gallery_images', JSON.stringify(newImages));
        }).catch(err => console.error("Error archiving images:", err));

        // Reset input so you can re-upload same file if deleted
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const removeImage = (indexToRemove) => {
        const newImages = images.filter((_, idx) => idx !== indexToRemove);
        setImages(newImages);
        localStorage.setItem('opening_gallery_images', JSON.stringify(newImages));
    };

    return (
        <div className="opening-gallery-wrapper">
            <h3 className="gallery-section-title">
                <span className="text-gradient">Meta Forex.</span> Opening Day Highlights.
            </h3>

            {images.length === 0 ? (
                <motion.div
                    className="gallery-placeholder"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="placeholder-content">
                        <div className="placeholder-logo-container">
                            <img src={logoIcon} alt="Meta Forex Icon" className="placeholder-icon" />
                            <img src={logoText} alt="Meta Forex Text" className="placeholder-text" />
                        </div>
                        <div className="placeholder-badge">
                            <Clock size={16} />
                            <span>Awaiting Media</span>
                        </div>
                        <h2>March 8th, 2026</h2>
                        <p>Our official grand opening media gallery is currently being curated. Upload the high-resolution event photography below to populate the live CMS array.</p>

                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            ref={fileInputRef}
                            style={{ display: 'none' }}
                            onChange={handleFileChange}
                        />
                        <button
                            className="btn-primary"
                            style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <UploadCloud size={20} /> Upload Event Photos
                        </button>
                    </div>
                </motion.div>
            ) : (
                <div className="gallery-active-container">
                    <div className="gallery-grid">
                        {images.map((src, idx) => (
                            <motion.div
                                key={idx}
                                className="gallery-image-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <img 
                                    src={src} 
                                    alt={`Meta Forex Bengaluru Branch Event Photo ${idx + 1}`} 
                                    className="gallery-image" 
                                    loading="lazy" 
                                />
                                <button className="remove-image-btn" onClick={() => removeImage(idx)} aria-label={`Remove Event Photo ${idx + 1}`}>
                                    <X size={16} />
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    {/* Uploader Footer */}
                    <div className="gallery-admin-controls">
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            ref={fileInputRef}
                            style={{ display: 'none' }}
                            onChange={handleFileChange}
                        />
                        <button
                            className="btn-secondary"
                            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <ImageIcon size={18} /> Append More Photography
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OpeningGallery;
