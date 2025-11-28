import React, { useState } from 'react';
import { motion } from 'framer-motion';

const RetouchingGallery = () => {
    const [activeCategory, setActiveCategory] = useState('portrait');

    const categories = {
        portrait: [
            { before: 'https://via.placeholder.com/400x500/cccccc/999999?text=Before', after: 'https://via.placeholder.com/400x500/D4AF37/ffffff?text=After' },
        ],
        beauty: [
            { before: 'https://via.placeholder.com/400x500/cccccc/999999?text=Before', after: 'https://via.placeholder.com/400x500/E7DCC9/333333?text=After' },
        ],
        color: [
            { before: 'https://via.placeholder.com/400x500/cccccc/999999?text=Before', after: 'https://via.placeholder.com/400x500/D4AF37/ffffff?text=After' },
        ],
    };

    return (
        <section id="retouching" className="section-luxury bg-luxury-ivory">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="heading-luxury">
                        Retouching <span className="text-gradient">Excellence</span>
                    </h2>
                    <p className="subheading-luxury">
                        See the transformation. Our editing brings out the best in every image.
                    </p>
                </motion.div>

                {/* Category Tabs */}
                <div className="flex justify-center gap-4 mb-12">
                    {Object.keys(categories).map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-3 rounded-lg font-semibold transition-all capitalize ${activeCategory === cat
                                    ? 'bg-luxury-gold text-luxury-black'
                                    : 'bg-white hover:bg-luxury-gold/50'
                                }`}
                        >
                            {cat} Retouching
                        </button>
                    ))}
                </div>

                {/* Before/After Grid */}
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {categories[activeCategory].map((item, index) => (
                        <div key={index} className="space-y-4">
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className="card-luxury"
                            >
                                <img src={item.before} alt="Before" className="w-full h-96 object-cover" />
                                <div className="p-4 bg-gray-100 text-center font-semibold">BEFORE</div>
                            </motion.div>
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="card-luxury"
                            >
                                <img src={item.after} alt="After" className="w-full h-96 object-cover" />
                                <div className="p-4 bg-luxury-gold text-center font-semibold text-luxury-black">AFTER</div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RetouchingGallery;
