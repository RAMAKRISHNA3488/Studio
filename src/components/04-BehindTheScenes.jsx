import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiImage } from 'react-icons/fi';

const BehindTheScenes = () => {
    const btsContent = [
        {
            type: 'image',
            src: 'https://via.placeholder.com/600x400/D4AF37/ffffff?text=On-Set+Setup',
            title: 'On-Set Photography'
        },
        {
            type: 'image',
            src: 'https://via.placeholder.com/600x400/E7DCC9/333333?text=Lighting+Setup',
            title: 'Professional Lighting'
        },
        {
            type: 'image',
            src: 'https://via.placeholder.com/600x400/D4AF37/ffffff?text=Editing+Process',
            title: 'Post-Production Magic'
        },
        {
            type: 'image',
            src: 'https://via.placeholder.com/600x400/E7DCC9/333333?text=Team+Working',
            title: 'Our Creative Team'
        },
    ];

    return (
        <section id="bts" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Behind The <span className="text-gradient">Scenes</span>
                    </h2>
                    <p className="subheading-luxury">
                        A glimpse into our creative process. See how we bring visions to life.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {btsContent.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative group rounded-2xl overflow-hidden shadow-lg hover-lift cursor-pointer"
                        >
                            <img
                                src={item.src}
                                alt={item.title}
                                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6">
                                <div>
                                    <h3 className="text-white text-2xl font-serif font-bold">{item.title}</h3>
                                </div>
                            </div>

                            {item.type === 'video' && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 bg-luxury-gold/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <FiPlay className="text-luxury-black text-2xl ml-1" />
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BehindTheScenes;
