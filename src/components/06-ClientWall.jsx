import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

const ClientWall = () => {
    const stats = [
        { number: '12,000+', label: 'Influencers' },
        { number: '5,000+', label: 'Brands' },
        { number: '50+', label: 'Awards' },
        { number: '98%', label: 'Satisfaction' },
    ];

    const brandLogos = [
        'Brand 1', 'Brand 2', 'Brand 3', 'Brand 4',
        'Brand 5', 'Brand 6', 'Brand 7', 'Brand 8',
    ];

    return (
        <section id="clients" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Trusted By <span className="text-gradient">Thousands</span>
                    </h2>
                    <p className="subheading-luxury">
                        Partnering with top influencers, brands, and creative professionals worldwide.
                    </p>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                                {stat.number}
                            </div>
                            <div className="text-gray-600 font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Brand Logos Slider */}
                <div className="relative overflow-hidden py-12 bg-luxury-ivory rounded-2xl">
                    <motion.div
                        className="flex gap-12 items-center"
                        animate={{ x: [0, -1000] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                        {[...brandLogos, ...brandLogos].map((brand, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 w-40 h-20 bg-white rounded-lg shadow-md flex items-center justify-center"
                            >
                                <span className="text-gray-400 font-semibold">{brand}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Trust Badges */}
                <div className="mt-12 flex flex-wrap justify-center gap-6">
                    {[
                        'ISO Certified',
                        'Award Winning',
                        '100% Satisfaction',
                        'Premium Quality'
                    ].map((badge, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-2 bg-luxury-gold/10 px-6 py-3 rounded-full"
                        >
                            <FiCheckCircle className="text-luxury-gold" />
                            <span className="font-semibold text-luxury-black">{badge}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientWall;
