import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiPlay } from 'react-icons/fi';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax */}
            <motion.div
                className="absolute inset-0 z-0"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-luxury-ivory z-10" />
                {/* Replace with actual hero image */}
                <div className="w-full h-full bg-cover bg-center" style={{
                    backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }} />
            </motion.div>

            {/* Content */}
            <div className="relative z-20 text-center container-luxury">
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    <motion.p
                        className="text-luxury-gold text-sm md:text-base tracking-[0.3em] mb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        PREMIUM PHOTOGRAPHY & VIDEOGRAPHY
                    </motion.p>

                    <motion.h1
                        className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                    >
                        Where Art
                        <br />
                        <span className="text-gradient">Meets Luxury</span>
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-luxury-beige max-w-2xl mx-auto mb-10"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.9 }}
                    >
                        Creating timeless memories through the lens of excellence.
                        Award-winning photography for influencers, brands, and premium clients.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1.1 }}
                    >
                        <motion.button
                            className="btn-luxury flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Book Your Session
                        </motion.button>
                        <motion.button
                            className="btn-luxury-outline flex items-center gap-2 bg-white/10 backdrop-blur-sm"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FiPlay /> View Portfolio
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <FiArrowDown className="text-luxury-gold text-2xl" />
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-10 w-40 h-40 bg-luxury-gold/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-10 w-60 h-60 bg-luxury-gold/10 rounded-full blur-3xl" />
        </section>
    );
};

export default Hero;
