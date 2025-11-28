import React from 'react';
import { motion } from 'framer-motion';

const Statistics = () => {
    const stats = [
        { number: '12,000+', label: 'Influencers Served', icon: '👥' },
        { number: '5,000+', label: 'Brand Partnerships', icon: '🤝' },
        { number: '50+', label: 'Industry Awards', icon: '🏆' },
        { number: '98%', label: 'Positive Reviews', icon: '⭐' },
        { number: '1M+', label: 'Photos Delivered', icon: '📸' },
        { number: '5M+', label: 'Reel Views Generated', icon: '👁️' },
    ];

    return (
        <section id="stats" className="section-luxury bg-luxury-gold">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury text-luxury-black">
                        Results That <span className="text-white">Speak</span>
                    </h2>
                    <p className="text-xl text-luxury-black/80 max-w-3xl mx-auto">
                        Numbers that showcase our commitment to excellence and client satisfaction.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover-lift"
                        >
                            <div className="text-5xl mb-4">{stat.icon}</div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                            <div className="text-luxury-black font-semibold">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Statistics;
