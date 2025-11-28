import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiMail, FiCalendar } from 'react-icons/fi';

const CaseStudies = () => {
    const caseStudies = [
        {
            client: "@FashionInfluencer",
            niche: "Fashion & Lifestyle",
            challenge: "Create viral-worthy content for Instagram growth",
            solution: "Premium photoshoot with trending aesthetics, professional editing, and reels production",
            results: {
                engagement: "+350%",
                followers: "+50K",
                brandDeals: "12+"
            },
            images: [
                "https://via.placeholder.com/400x500/D4AF37/ffffff?text=Image+1",
                "https://via.placeholder.com/400x500/E7DCC9/333333?text=Image+2",
            ]
        },
        {
            client: "Luxury Fashion Brand",
            niche: "E-Commerce Product Photography",
            challenge: "Showcase premium product line with editorial quality",
            solution: "Studio setup with professional lighting, model coordination, and post-production excellence",
            results: {
                sales: "+240%",
                conversion: "+180%",
                engagement: "+420%"
            },
            images: [
                "https://via.placeholder.com/400x500/D4AF37/ffffff?text=Image+3",
                "https://via.placeholder.com/400x500/E7DCC9/333333?text=Image+4",
            ]
        },
    ];

    return (
        <section id="case-studies" className="section-luxury bg-luxury-ivory">
            <div className="container-luxury">
                {/* Header */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Success <span className="text-gradient">Stories</span>
                    </h2>
                    <p className="subheading-luxury">
                        Real results from real clients. See how we've helped brands and influencers succeed.
                    </p>
                </motion.div>

                {/* Case Studies */}
                <div className="space-y-20">
                    {caseStudies.map((study, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                                } gap-8 lg:gap-12 items-center`}
                        >
                            {/* Images */}
                            <div className="flex-1 flex gap-4">
                                {study.images.map((img, imgIndex) => (
                                    <motion.div
                                        key={imgIndex}
                                        className="flex-1 rounded-2xl overflow-hidden shadow-xl hover-lift"
                                        whileHover={{ scale: 1.02 }}
                                    >
                                        <img
                                            src={img}
                                            alt={`Case study ${index + 1}`}
                                            className="w-full h-[500px] object-cover"
                                        />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                                <div className="inline-block bg-luxury-gold text-luxury-black px-4 py-1 rounded-full text-sm font-semibold mb-4">
                                    {study.niche}
                                </div>

                                <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                                    {study.client}
                                </h3>

                                <div className="space-y-4 mb-6">
                                    <div>
                                        <h4 className="font-bold text-luxury-gold mb-2">Challenge</h4>
                                        <p className="text-gray-700">{study.challenge}</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-luxury-gold mb-2">Our Solution</h4>
                                        <p className="text-gray-700">{study.solution}</p>
                                    </div>
                                </div>

                                {/* Results */}
                                <div className="bg-white p-6 rounded-2xl shadow-lg">
                                    <h4 className="font-bold mb-4 flex items-center gap-2">
                                        <FiTrendingUp className="text-luxury-gold" />
                                        Achieved Results
                                    </h4>
                                    <div className="grid grid-cols-3 gap-4">
                                        {Object.entries(study.results).map(([key, value], i) => (
                                            <div key={i} className="text-center">
                                                <div className="text-2xl font-bold text-luxury-gold">{value}</div>
                                                <div className="text-sm text-gray-600 capitalize">{key}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
