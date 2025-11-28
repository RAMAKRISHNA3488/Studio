import React from 'react';
import { motion } from 'framer-motion';
import { FiCamera, FiMonitor, FiZap } from 'react-icons/fi';

const EquipmentShowcase = () => {
    const equipment = [
        {
            category: 'Cameras',
            icon: <FiCamera />,
            items: [
                { name: 'Sony A7R V', specs: '61MP Full-Frame' },
                { name: 'Canon EOS R5', specs: '45MP + 8K Video' },
                { name: 'Nikon Z9', specs: 'Professional Flagship' },
            ]
        },
        {
            category: 'Lighting',
            icon: <FiZap />,
            items: [
                { name: 'Profoto B10 Plus', specs: '500Ws Strobe' },
                { name: 'Godox AD600', specs: 'Portable Flash' },
                { name: 'Aputure 600D', specs: 'LED Continuous Light' },
            ]
        },
        {
            category: 'Post-Production',
            icon: <FiMonitor />,
            items: [
                { name: 'Mac Studio M2 Ultra', specs: '128GB RAM' },
                { name: 'BenQ SW321C', specs: '4K Color-Accurate Display' },
                { name: 'Wacom Cintiq Pro', specs: 'Professional Tablet' },
            ]
        },
    ];

    return (
        <section id="equipment" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Pro-Grade <span className="text-gradient">Equipment</span>
                    </h2>
                    <p className="subheading-luxury">
                        Industry-leading tools to deliver exceptional results every time.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {equipment.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-luxury-ivory p-8 rounded-2xl shadow-lg hover-lift"
                        >
                            <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center mb-6">
                                <div className="text-luxury-black text-2xl">{category.icon}</div>
                            </div>

                            <h3 className="text-2xl font-serif font-bold mb-6">{category.category}</h3>

                            <div className="space-y-4">
                                {category.items.map((item, itemIndex) => (
                                    <div key={itemIndex} className="border-l-4 border-luxury-gold pl-4">
                                        <h4 className="font-bold text-luxury-black">{item.name}</h4>
                                        <p className="text-sm text-gray-600">{item.specs}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Investment Statement */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center bg-luxury-gold/10 p-8 rounded-2xl"
                >
                    <p className="text-lg text-gray-700">
                        <span className="font-bold text-luxury-gold">$250,000+</span> invested in professional equipment
                        to ensure your images are captured with the highest quality standards.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default EquipmentShowcase;
