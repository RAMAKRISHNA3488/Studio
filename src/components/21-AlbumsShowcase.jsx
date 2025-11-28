import React from 'react';
import { motion } from 'framer-motion';

const AlbumsShowcase = () => {
    const products = [
        {
            name: 'Premium Wedding Album',
            description: 'Luxury leather-bound album with 50 pages',
            price: '$800',
            image: 'https://via.placeholder.com/400x300/D4AF37/ffffff?text=Wedding+Album'
        },
        {
            name: 'Photo Book',
            description: 'Hardcover photo book with custom design',
            price: '$250',
            image: 'https://via.placeholder.com/400x300/E7DCC9/333333?text=Photo+Book'
        },
        {
            name: 'Canvas Prints',
            description: 'Museum-quality canvas prints, multiple sizes',
            price: 'From $150',
            image: 'https://via.placeholder.com/400x300/D4AF37/ffffff?text=Canvas+Print'
        },
        {
            name: 'Framed Prints',
            description: 'Custom framing with premium materials',
            price: 'From $200',
            image: 'https://via.placeholder.com/400x300/E7DCC9/333333?text=Framed+Print'
        },
    ];

    return (
        <section id="albums" className="section-luxury bg-luxury-ivory">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Premium <span className="text-gradient">Keepsakes</span>
                    </h2>
                    <p className="subheading-luxury">
                        Transform your memories into tangible treasures.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover-lift"
                        >
                            <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                            <div className="p-6">
                                <h3 className="text-2xl font-serif font-bold mb-2">{product.name}</h3>
                                <p className="text-gray-600 mb-4">{product.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold text-luxury-gold">{product.price}</span>
                                    <button className="btn-luxury">Order Now</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AlbumsShowcase;
