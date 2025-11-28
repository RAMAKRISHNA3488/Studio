import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MoodboardSection = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = ['all', 'Fashion', 'Portrait', 'Wedding', 'Editorial'];

    const moodboardItems = [
        { category: 'Fashion', color: '#D4AF37', title: 'Gold Elegance' },
        { category: 'Portrait', color: '#E7DCC9', title: 'Soft Beige' },
        { category: 'Wedding', color: '#FAF7F2', title: 'Ivory Dreams' },
        { category: 'Editorial', color: '#0B0B0B', title: 'Bold Black' },
        { category: 'Fashion', color: '#FF6B6B', title: 'Passionate Red' },
        { category: 'Portrait', color: '#4ECDC4', title: 'Serene Teal' },
        { category: 'Wedding', color: '#FFE66D', title: 'Sunny Yellow' },
        { category: 'Editorial', color: '#A8DADC', title: 'Peaceful Blue' },
    ];

    const filteredItems = selectedCategory === 'all'
        ? moodboardItems
        : moodboardItems.filter(item => item.category === selectedCategory);

    return (
        <section id="moodboard" className="section-luxury bg-luxury-beige">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="heading-luxury">
                        Creative <span className="text-gradient">Inspiration</span>
                    </h2>
                    <p className="subheading-luxury">
                        Explore themes, colors, and concepts for your perfect photoshoot.
                    </p>
                </motion.div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category, index) => (
                        <motion.button
                            key={index}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-3 rounded-lg font-semibold transition-all ${selectedCategory === category
                                    ? 'bg-luxury-gold text-luxury-black shadow-lg'
                                    : 'bg-white text-luxury-black hover:bg-luxury-gold/50'
                                }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </motion.button>
                    ))}
                </div>

                {/* Moodboard Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {filteredItems.map((item, index) => (
                        <motion.div
                            key={index}
                            layout
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="aspect-square rounded-2xl overflow-hidden shadow-lg hover-lift cursor-pointer group"
                            style={{ backgroundColor: item.color }}
                        >
                            <div className="w-full h-full flex items-end p-6 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                <div>
                                    <div className="text-xs text-luxury-gold mb-1">{item.category}</div>
                                    <div className="text-white font-serif font-bold">{item.title}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default MoodboardSection;
