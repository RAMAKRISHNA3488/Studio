import React from 'react';
import { motion } from 'framer-motion';
import { FiMaximize2 } from 'react-icons/fi';

const VirtualTour = () => {
    return (
        <section id="virtual-tour" className="section-luxury bg-luxury-beige">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Virtual Studio <span className="text-gradient">Tour</span>
                    </h2>
                    <p className="subheading-luxury">
                        Explore our premium studio space from anywhere. Experience the luxury before you visit.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                        {/* 360 Tour Placeholder */}
                        <div className="aspect-video bg-gradient-to-br from-luxury-black via-gray-800 to-luxury-black flex items-center justify-center">
                            <div className="text-center">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    className="w-24 h-24 mx-auto mb-6 border-4 border-luxury-gold border-t-transparent rounded-full"
                                />
                                <h3 className="text-2xl font-serif text-luxury-gold mb-4">360° Studio Tour</h3>
                                <p className="text-luxury-beige mb-6">Click to start virtual tour</p>
                                <button className="btn-luxury flex items-center gap-2 mx-auto">
                                    <FiMaximize2 /> Launch Tour
                                </button>
                            </div>
                        </div>

                        {/* Hotspot Indicators */}
                        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-luxury-gold rounded-full animate-ping" />
                        <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-luxury-gold rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
                        <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-luxury-gold rounded-full animate-ping" style={{ animationDelay: '1s' }} />
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                        {[
                            { name: 'Main Studio', size: '2000 sq ft' },
                            { name: 'Makeup Room', size: 'Premium' },
                            { name: 'Equipment', size: 'Pro-Grade' },
                            { name: 'Backdrops', size: '20+ Themes' },
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-4 rounded-xl text-center shadow-lg hover-lift"
                            >
                                <div className="text-luxury-gold font-bold text-lg">{feature.name}</div>
                                <div className="text-gray-600 text-sm">{feature.size}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default VirtualTour;
