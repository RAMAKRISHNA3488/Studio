import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiStar } from 'react-icons/fi';

const SocialProof = () => {
    const posts = [
        { image: 'https://via.placeholder.com/300x300/D4AF37/ffffff?text=Post+1', likes: '2.4K', handle: '@influencer1' },
        { image: 'https://via.placeholder.com/300x300/E7DCC9/333333?text=Post+2', likes: '3.1K', handle: '@influencer2' },
        { image: 'https://via.placeholder.com/300x300/D4AF37/ffffff?text=Post+3', likes: '1.8K', handle: '@influencer3' },
        { image: 'https://via.placeholder.com/300x300/E7DCC9/333333?text=Post+4', likes: '4.2K', handle: '@influencer4' },
        { image: 'https://via.placeholder.com/300x300/D4AF37/ffffff?text=Post+5', likes: '2.9K', handle: '@influencer5' },
        { image: 'https://via.placeholder.com/300x300/E7DCC9/333333?text=Post+6', likes: '3.5K', handle: '@influencer6' },
    ];

    return (
        <section id="social-proof" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <FiInstagram className="text-luxury-gold text-5xl mx-auto mb-6" />
                    <h2 className="heading-luxury">
                        Clients Love <span className="text-gradient">Sharing</span>
                    </h2>
                    <p className="subheading-luxury">
                        See what our clients are posting on Instagram. Tag us to be featured!
                    </p>
                </motion.div>

                {/* Social Feed Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
                    {posts.map((post, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="relative group rounded-2xl overflow-hidden shadow-lg hover-lift cursor-pointer"
                        >
                            <img src={post.image} alt="Client post" className="w-full aspect-square object-cover" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                                <div className="flex items-center gap-2 text-white">
                                    <FiStar className="fill-current" />
                                    <span className="font-bold">{post.likes} likes</span>
                                </div>
                                <div className="text-luxury-gold font-semibold">{post.handle}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Google Reviews */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="bg-luxury-ivory p-12 rounded-2xl text-center"
                >
                    <div className="flex justify-center gap-2 mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <FiStar key={star} className="text-luxury-gold text-3xl fill-current" />
                        ))}
                    </div>
                    <div className="text-4xl font-bold text-luxury-black mb-2">4.9/5.0</div>
                    <div className="text-gray-600">Based on 500+ Google Reviews</div>
                </motion.div>
            </div>
        </section>
    );
};

export default SocialProof;
