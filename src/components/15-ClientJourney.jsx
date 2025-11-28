import React from 'react';
import { motion } from 'framer-motion';

const ClientJourney = () => {
    const steps = [
        {
            number: '01',
            title: 'Consultation',
            description: 'Initial discussion to understand your vision and requirements',
        },
        {
            number: '02',
            title: 'Concept Planning',
            description: 'Creative direction, mood boards, and shot list preparation',
        },
        {
            number: '03',
            title: 'Outfit Guidance',
            description: 'Personalized styling recommendations for maximum impact',
        },
        {
            number: '04',
            title: 'Makeup & Styling',
            description: 'Professional makeup artist and hair stylist on set',
        },
        {
            number: '05',
            title: 'Photoshoot',
            description: 'Professional session with our award-winning team',
        },
        {
            number: '06',
            title: 'Editing',
            description: 'Premium retouching and color grading',
        },
        {
            number: '07',
            title: 'Delivery',
            description: 'High-resolution images via premium online gallery',
        },
        {
            number: '08',
            title: 'Album & Prints',
            description: 'Custom albums and print packages (optional)',
        },
    ];

    return (
        <section id="journey" className="section-luxury bg-luxury-ivory">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Your <span className="text-gradient">Journey</span>
                    </h2>
                    <p className="subheading-luxury">
                        From first contact to final delivery, we ensure a seamless premium experience.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative flex items-center gap-8 mb-12 last:mb-0"
                        >
                            {/* Number Circle */}
                            <div className="flex-shrink-0 w-20 h-20 bg-luxury-gold rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-2xl font-bold text-luxury-black">{step.number}</span>
                            </div>

                            {/* Content */}
                            <div className="flex-1 bg-white p-6 rounded-2xl shadow-lg hover-lift">
                                <h3 className="text-2xl font-serif font-bold mb-2">{step.title}</h3>
                                <p className="text-gray-600">{step.description}</p>
                            </div>

                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className="absolute left-10 top-20 w-0.5 h-12 bg-luxury-gold/30" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientJourney;
