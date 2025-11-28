import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CinematicLoader = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 2;
            });
        }, 30);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            className="fixed inset-0 bg-luxury-black flex items-center justify-center z-50"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="text-center">
                {/* Logo Animation */}
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-8"
                >
                    <h1 className="text-6xl md:text-8xl font-serif text-gradient">
                        LUXURY STUDIO
                    </h1>
                    <p className="text-luxury-gold text-lg mt-4 tracking-[0.3em]">
                        PHOTOGRAPHY & VIDEOGRAPHY
                    </p>
                </motion.div>

                {/* Loading Bar */}
                <div className="w-80 h-1 bg-luxury-beige/20 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-luxury-gold via-yellow-500 to-luxury-gold"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>

                {/* Loading Text */}
                <motion.p
                    className="text-luxury-beige text-sm mt-6 tracking-wide"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    Crafting your premium experience...
                </motion.p>
            </div>
        </motion.div>
    );
};

export default CinematicLoader;
