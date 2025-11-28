import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiStar, FiTrendingUp } from 'react-icons/fi';

const Awards = () => {
    const awards = [
        {
            title: 'Best Photography Studio 2024',
            issuer: 'International Photography Awards',
            year: '2024',
            icon: <FiAward />
        },
        {
            title: 'Excellence in Portrait Photography',
            issuer: 'Professional Photographers Association',
            year: '2023',
            icon: <FiStar />
        },
        {
            title: 'Top 10 Creative Studios',
            issuer: 'Creative Industry Awards',
            year: '2023',
            icon: <FiTrendingUp />
        },
    ];

    const pressMentions = [
        { publication: 'Vogue Magazine', feature: 'Featured Photographer' },
        { publication: 'Photography Weekly', feature: 'Cover Story' },
        { publication: 'Creative Review', feature: 'Studio of the Month' },
    ];

    return (
        <section id="awards" className="section-luxury bg-luxury-ivory">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Awards & <span className="text-gradient">Recognition</span>
                    </h2>
                    <p className="subheading-luxury">
                        Honored by industry leaders for excellence and innovation in photography.
                    </p>
                </motion.div>

                {/* Awards Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {awards.map((award, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-lg hover-lift text-center"
                        >
                            <div className="w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <div className="text-luxury-gold text-3xl">{award.icon}</div>
                            </div>
                            <h3 className="text-xl font-serif font-bold mb-2">{award.title}</h3>
                            <p className="text-gray-600 mb-2">{award.issuer}</p>
                            <div className="inline-block bg-luxury-gold px-4 py-1 rounded-full text-sm font-semibold">
                                {award.year}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Press Mentions */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="bg-luxury-black text-white p-12 rounded-2xl"
                >
                    <h3 className="text-3xl font-serif font-bold text-center mb-8 text-luxury-gold">
                        Featured In
                    </h3>
                    <div className="grid md:grid-cols-3 gap-8">
                        {pressMentions.map((press, index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: 0.9, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <h4 className="text-2xl font-serif font-bold mb-2">{press.publication}</h4>
                                <p className="text-luxury-beige">{press.feature}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Awards;
