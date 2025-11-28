import React from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiCheck } from 'react-icons/fi';

const LuxuryAddons = () => {
    const addons = [
        {
            name: 'Premium Retouch',
            price: '$150',
            description: 'Advanced skin retouching and beauty enhancement',
            features: ['Professional skin smoothing', 'Body contouring', 'Hair detail enhancement']
        },
        {
            name: '4K Cinematic Video',
            price: '$800',
            description: 'Hollywood-grade video production',
            features: ['4K resolution', 'Color grading', 'Cinematic editing']
        },
        {
            name: 'Drone Footage',
            price: '$400',
            description: 'Aerial photography and videography',
            features: ['Licensed drone pilot', '4K aerial shots', 'Cinematic movements']
        },
        {
            name: 'Makeup Artist',
            price: '$250',
            description: 'Professional makeup and styling',
            features: ['Premium products', 'Multiple looks', 'Touch-up service']
        },
        {
            name: 'Designer Outfits',
            price: '$300',
            description: 'Access to luxury wardrobe collection',
            features: ['Designer pieces', 'Multiple options', 'Styling consultation']
        },
        {
            name: 'Custom Props & Sets',
            price: '$500',
            description: 'Tailored set design for unique themes',
            features: ['Custom backdrops', 'Theme props', 'Professional setup']
        },
    ];

    return (
        <section id="addons" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Premium <span className="text-gradient">Add-ons</span>
                    </h2>
                    <p className="subheading-luxury">
                        Elevate your session with our exclusive premium services.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {addons.map((addon, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-luxury-ivory p-8 rounded-2xl shadow-lg hover-lift group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-serif font-bold">{addon.name}</h3>
                                <button className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <FiPlus className="text-luxury-black" />
                                </button>
                            </div>

                            <div className="text-3xl font-bold text-luxury-gold mb-4">{addon.price}</div>
                            <p className="text-gray-600 mb-6">{addon.description}</p>

                            <div className="space-y-2">
                                {addon.features.map((feature, fIndex) => (
                                    <div key={fIndex} className="flex items-center gap-2 text-sm text-gray-700">
                                        <FiCheck className="text-luxury-gold flex-shrink-0" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LuxuryAddons;
