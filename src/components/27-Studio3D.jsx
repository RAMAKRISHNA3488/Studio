import React from 'react';
import { motion } from 'framer-motion';
import { FiMaximize2 } from 'react-icons/fi';

const Studio3D = () => {
    return (
        <section id="3d-studio" className="section-luxury bg-luxury-black text-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury text-white">
                        Interactive <span className="text-gradient">3D Studio</span>
                    </h2>
                    <p className="subheading-luxury text-luxury-beige">
                        Explore our studio space in stunning 3D. Move around and discover every detail.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="relative aspect-video bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
                        {/* Placeholder for 3D viewer */}
                        <div className="text-center">
                            <motion.div
                                animate={{ rotateY: 360 }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="w-32 h-32 mx-auto mb-8 border-8 border-luxury-gold border-l-transparent rounded-full"
                                style={{ transformStyle: 'preserve-3d' }}
                            />
                            <h3 className="text-3xl font-serif text-luxury-gold mb-4">3D Studio Experience</h3>
                            <p className="text-luxury-beige mb-6">Click and drag to explore the studio</p>
                            <button className="btn-luxury flex items-center gap-2 mx-auto">
                                <FiMaximize2 /> Launch 3D View
                            </button>
                        </div>

                        {/* Interactive Points */}
                        <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-luxury-gold rounded-full cursor-pointer hover:scale-125 transition-transform" />
                        <div className="absolute top-1/2 right-1/3 w-6 h-6 bg-luxury-gold rounded-full cursor-pointer hover:scale-125 transition-transform" />
                        <div className="absolute bottom-1/3 left-1/2 w-6 h-6 bg-luxury-gold rounded-full cursor-pointer hover:scale-125 transition-transform" />
                    </div>

                    {/* Controls Info */}
                    <div className="grid grid-cols-3 gap-4 mt-8 text-center">
                        <div className="bg-white/5 p-4 rounded-xl">
                            <div className="text-luxury-gold font-bold mb-1">Click & Drag</div>
                            <div className="text-sm text-luxury-beige">Rotate view</div>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl">
                            <div className="text-luxury-gold font-bold mb-1">Scroll</div>
                            <div className="text-sm text-luxury-beige">Zoom in/out</div>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl">
                            <div className="text-luxury-gold font-bold mb-1">Click Hotspots</div>
                            <div className="text-sm text-luxury-beige">View details</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Studio3D;
