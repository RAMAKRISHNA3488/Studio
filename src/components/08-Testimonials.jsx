import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiStar } from 'react-icons/fi';

const Testimonials = () => {
    const [activeTab, setActiveTab] = useState('video');

    const testimonials = {
        video: [
            {
                name: 'Sarah Johnson',
                role: 'Fashion Influencer',
                thumbnail: 'https://via.placeholder.com/400x300/D4AF37/ffffff?text=Video+Testimonial',
                rating: 5
            },
            {
                name: 'Michael Chen',
                role: 'Brand CEO',
                thumbnail: 'https://via.placeholder.com/400x300/E7DCC9/333333?text=Video+Testimonial',
                rating: 5
            },
        ],
        written: [
            {
                name: 'Emily Rodriguez',
                role: 'Model',
                image: 'https://via.placeholder.com/80x80/D4AF37/ffffff?text=ER',
                text: "Absolutely phenomenal experience! The team's attention to detail and creative vision exceeded all expectations. My portfolio has never looked better.",
                rating: 5,
            },
            {
                name: 'David Park',
                role: 'Restaurant Owner',
                image: 'https://via.placeholder.com/80x80/E7DCC9/333333?text=DP',
                text: 'Professional, creative, and reliable. They transformed our brand imagery and helped us attract premium clientele. Highly recommended!',
                rating: 5
            },
            {
                name: 'Lisa Thompson',
                role: 'Wedding Client',
                image: 'https://via.placeholder.com/80x80/D4AF37/ffffff?text=LT',
                text: 'Our wedding photos are absolutely stunning! They captured every precious moment with such artistry. Worth every penny.',
                rating: 5
            },
        ]
    };

    return (
        <section id="testimonials" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="heading-luxury">
                        Client <span className="text-gradient">Testimonials</span>
                    </h2>
                    <p className="subheading-luxury">
                        Don't just take our word for it. Hear from our satisfied clients.
                    </p>
                </motion.div>

                {/* Tab Switcher */}
                <div className="flex justify-center gap-4 mb-12">
                    {['video', 'written'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-8 py-3 rounded-lg font-semibold transition-all ${activeTab === tab
                                    ? 'bg-luxury-gold text-luxury-black'
                                    : 'bg-luxury-beige text-luxury-black hover:bg-luxury-gold/50'
                                }`}
                        >
                            {tab === 'video' ? 'Video' : 'Written'} Testimonials
                        </button>
                    ))}
                </div>

                {/* Video Testimonials */}
                {activeTab === 'video' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
                    >
                        {testimonials.video.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="relative rounded-2xl overflow-hidden shadow-xl hover-lift cursor-pointer group"
                            >
                                <img src={item.thumbnail} alt={item.name} className="w-full" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <div className="w-16 h-16 bg-luxury-gold/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <FiPlay className="text-luxury-black text-2xl ml-1" />
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                                    <h4 className="text-white font-bold">{item.name}</h4>
                                    <p className="text-luxury-beige text-sm">{item.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}

                {/* Written Testimonials */}
                {activeTab === 'written' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {testimonials.written.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-luxury-ivory p-8 rounded-2xl shadow-lg hover-lift"
                            >
                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(item.rating)].map((_, i) => (
                                        <FiStar key={i} className="text-luxury-gold fill-current" />
                                    ))}
                                </div>

                                {/* Text */}
                                <p className="text-gray-700 mb-6 italic">"{item.text}"</p>

                                {/* Author */}
                                <div className="flex items-center gap-4">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                    <div>
                                        <div className="font-bold">{item.name}</div>
                                        <div className="text-sm text-gray-600">{item.role}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default Testimonials;
