import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiVolume2, FiVolumeX } from 'react-icons/fi';

const CinematicVideoIntro = () => {
    const [showIntro, setShowIntro] = useState(true);
    const [muted, setMuted] = useState(true);

    useEffect(() => {
        // Auto-close after 10 seconds
        const timer = setTimeout(() => {
            setShowIntro(false);
        }, 10000);

        return () => clearTimeout(timer);
    }, []);

    if (!showIntro) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black"
            >
                {/* Video Background */}
                <div className="absolute inset-0 overflow-hidden">
                    {/* Replace with actual video */}
                    <div className="w-full h-full bg-gradient-to-br from-luxury-black via-gray-900 to-luxury-black">
                        {/* Placeholder for actual video */}
                        <motion.div
                            className="absolute inset-0 flex items-center justify-center"
                            initial={{ scale: 1.2 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 10, ease: "easeOut" }}
                        >
                            <div className="relative">
                                <motion.div
                                    className="text-center"
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5, duration: 1 }}
                                >
                                    <h1 className="text-6xl md:text-8xl font-serif text-luxury-gold mb-4">
                                        Capturing Moments
                                    </h1>
                                    <p className="text-2xl md:text-4xl text-luxury-beige tracking-wide">
                                        Creating Memories
                                    </p>
                                </motion.div>

                                {/* Cinematic Light Rays */}
                                <motion.div
                                    className="absolute -inset-40 bg-gradient-radial from-luxury-gold/20 to-transparent blur-3xl"
                                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Controls */}
                <div className="absolute top-6 right-6 flex gap-4 z-10">
                    <button
                        onClick={() => setMuted(!muted)}
                        className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all"
                    >
                        {muted ? <FiVolumeX className="text-white text-xl" /> : <FiVolume2 className="text-white text-xl" />}
                    </button>
                    <button
                        onClick={() => setShowIntro(false)}
                        className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all"
                    >
                        <FiX className="text-white text-xl" />
                    </button>
                </div>

                {/* Skip Button */}
                <motion.button
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2 px-8 py-3 border border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-black transition-all duration-300"
                    onClick={() => setShowIntro(false)}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 2 }}
                >
                    SKIP INTRO
                </motion.button>
            </motion.div>
        </AnimatePresence>
    );
};

export default CinematicVideoIntro;
