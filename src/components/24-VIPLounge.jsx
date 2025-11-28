import React from 'react';
import { motion } from 'framer-motion';
import { FiCoffee, FiWifi, FiMusic, FiStar } from 'react-icons/fi';

const VIPLounge = () => {
    const amenities = [
        { icon: <FiCoffee />, name: 'Premium Coffee Bar', description: 'Complimentary beverages & snacks' },
        { icon: <FiStar />, name: 'Private Dressing Room', description: 'Spacious changing area with mirrors' },
        { icon: <FiMusic />, name: 'Premium Sound System', description: 'Curated playlists for your mood' },
        { icon: <FiWifi />, name: 'High-Speed WiFi', description: 'Stay connected during your session' },
    ];

    const images = [
        'https://via.placeholder.com/300x200/D4AF37/ffffff?text=Lounge',
        'https://via.placeholder.com/300x200/E7DCC9/333333?text=Makeup+Room',
        'https://via.placeholder.com/300x200/D4AF37/ffffff?text=Coffee+Bar',
    ];

    return (
        <section id="lounge" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        VIP <span className="text-gradient">Lounge</span>
                    </h2>
                    <p className="subheading-luxury">
                        Luxury amenities designed for your ultimate comfort and relaxation.
                    </p>
                </motion.div>

                {/* Images */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="rounded-2xl overflow-hidden shadow-xl hover-lift"
                        >
                            <img src={img} alt="VIP Lounge" className="w-full h-64 object-cover" />
                        </motion.div>
                    ))}
                </div>

                {/* Amenities */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {amenities.map((amenity, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-luxury-ivory p-6 rounded-2xl text-center hover-lift"
                        >
                            <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-4">
                                <div className="text-luxury-black text-2xl">{amenity.icon}</div>
                            </div>
                            <h3 className="font-bold text-lg mb-2">{amenity.name}</h3>
                            <p className="text-sm text-gray-600">{amenity.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default VIPLounge;
