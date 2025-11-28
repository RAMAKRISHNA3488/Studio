import React from 'react';
import { motion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';

const CreativeReels = () => {
    const reels = [
        { thumbnail: 'https://via.placeholder.com/300x400/D4AF37/ffffff?text=Reel+1', views: '1.2M' },
        { thumbnail: 'https://via.placeholder.com/300x400/E7DCC9/333333?text=Reel+2', views: '850K' },
        { thumbnail: 'https://via.placeholder.com/300x400/D4AF37/ffffff?text=Reel+3', views: '2.1M' },
        { thumbnail: 'https://via.placeholder.com/300x400/E7DCC9/333333?text=Reel+4', views: '1.5M' },
    ];

    return (
        <section id="reels" className="section-luxury bg-luxury-black text-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury text-white">
                        Viral <span className="text-gradient">Content</span>
                    </h2>
                    <p className="subheading-luxury text-luxury-beige">
                        Cinematic reels that captivate and engage millions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {reels.map((reel, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative rounded-2xl overflow-hidden group cursor-pointer hover-lift"
                        >
                            <img src={reel.thumbnail} alt="Reel" className="w-full h-96 object-cover" />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center">
                                    <FiPlay className="text-luxury-black text-2xl ml-1" />
                                </div>
                            </div>
                            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                                {reel.views} views
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CreativeReels;
