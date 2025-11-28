import React from 'react';
import { motion } from 'framer-motion';

const ShootThemes = () => {
    const themes = [
        { name: 'Gold Elegance', color: 'from-yellow-600 to-yellow-400', image: 'https://via.placeholder.com/300x400/D4AF37/ffffff?text=Gold' },
        { name: 'Premium White', color: 'from-gray-100 to-white', textColor: 'text-gray-800', image: 'https://via.placeholder.com/300x400/FAF7F2/333333?text=White' },
        { name: 'Hollywood Glam', color: 'from-red-600 to-pink-500', image: 'https://via.placeholder.com/300x400/DC143C/ffffff?text=Glam' },
        { name: 'Boho Chic', color: 'from-amber-600 to-orange-400', image: 'https://via.placeholder.com/300x400/E7DCC9/333333?text=Boho' },
        { name: 'Floral Dreams', color: 'from-pink-400 to-purple-400', image: 'https://via.placeholder.com/300x400/FFB6C1/ffffff?text=Floral' },
        { name: 'Neon Nights', color: 'from-purple-600 to-blue-500', image: 'https://via.placeholder.com/300x400/9370DB/ffffff?text=Neon' },
        { name: 'Romantic Couple', color: 'from-rose-600 to-red-400', image: 'https://via.placeholder.com/300x400/FFB6C1/ffffff?text=Couple' },
        { name: 'Kids Fantasy', color: 'from-cyan-400 to-blue-400', image: 'https://via.placeholder.com/300x400/87CEEB/ffffff?text=Kids' },
    ];

    return (
        <section id="themes" className="section-luxury bg-luxury-ivory">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Stunning <span className="text-gradient">Themes</span>
                    </h2>
                    <p className="subheading-luxury">
                        Choose from our curated collection of premium photoshoot themes.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {themes.map((theme, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="relative rounded-2xl overflow-hidden shadow-xl hover-lift cursor-pointer group"
                        >
                            <img src={theme.image} alt={theme.name} className="w-full h-80 object-cover" />
                            <div className={`absolute inset-0 bg-gradient-to-t ${theme.color} opacity-60 group-hover:opacity-80 transition-opacity`} />
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <h3 className={`text-2xl font-serif font-bold ${theme.textColor || 'text-white'}`}>
                                    {theme.name}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShootThemes;
