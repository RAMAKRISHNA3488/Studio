import React from 'react';
import { motion } from 'framer-motion';

const PortfolioIntro = () => {
    return (
        <section className="section-luxury bg-luxury-black overflow-hidden">
            <div className="container-luxury">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="text-center"
                >
                    <motion.h2
                        className="text-6xl md:text-8xl font-serif font-bold mb-8"
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        <span className="text-gradient">PORTFOLIO</span>
                    </motion.h2>

                    <motion.p
                        className="text-2xl text-luxury-beige max-w-3xl mx-auto"
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                    >
                        A collection of our finest work
                    </motion.p>
                </motion.div>

                {/* Decorative Elements */}
                <div className="relative mt-16 h-40">
                    <motion.div
                        className="absolute left-1/4 top-0 w-2 h-40 bg-luxury-gold"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                    />
                    <motion.div
                        className="absolute right-1/4 top-0 w-2 h-40 bg-luxury-gold"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.9, duration: 0.6 }}
                    />
                </div>
            </div>
        </section>
    );
};

export default PortfolioIntro;
