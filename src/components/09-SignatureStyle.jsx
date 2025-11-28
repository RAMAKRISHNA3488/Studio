import React from 'react';
import { motion } from 'framer-motion';
import { FiAperture } from 'react-icons/fi';

const SignatureStyle = () => {
    const styleElements = [
        { name: 'Color Grading', description: 'Warm, cinematic tones with rich depth' },
        { name: 'Lighting', description: 'Dramatic, mood-enhancing illumination' },
        { name: 'Composition', description: 'Balanced framing with artistic flair' },
        { name: 'Editing', description: 'Premium retouching with natural aesthetics' },
    ];

    const sampleImages = [
        'https://via.placeholder.com/300x400/D4AF37/ffffff?text=Style+1',
        'https://via.placeholder.com/300x400/E7DCC9/333333?text=Style+2',
        'https://via.placeholder.com/300x400/D4AF37/ffffff?text=Style+3',
        'https://via.placeholder.com/300x400/E7DCC9/333333?text=Style+4',
    ];

    return (
        <section id="signature" className="section-luxury bg-luxury-black text-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <FiAperture className="text-luxury-gold text-5xl mx-auto mb-6" />
                    <h2 className="heading-luxury text-white">
                        Our Signature <span className="text-gradient">Style</span>
                    </h2>
                    <p className="subheading-luxury text-luxury-beige">
                        A distinctive visual language that sets your content apart.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Style Description */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-3xl font-serif font-bold mb-6 text-luxury-gold">
                            The Art of Visual Storytelling
                        </h3>
                        <p className="text-luxury-beige mb-8 leading-relaxed">
                            Our signature style blends timeless elegance with contemporary aesthetics.
                            Every image we create carries a distinct mood—luxurious, cinematic, and emotionally resonant.
                        </p>

                        <div className="space-y-6">
                            {styleElements.map((element, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ x: -30, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="border-l-4 border-luxury-gold pl-6"
                                >
                                    <h4 className="text-xl font-bold text-luxury-gold mb-2">{element.name}</h4>
                                    <p className="text-luxury-beige">{element.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Sample Gallery */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {sampleImages.map((img, index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: 0.9, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="rounded-2xl overflow-hidden shadow-2xl hover-lift"
                                whileHover={{ scale: 1.05 }}
                            >
                                <img src={img} alt={`Style sample ${index + 1}`} className="w-full h-64 object-cover" />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default SignatureStyle;
