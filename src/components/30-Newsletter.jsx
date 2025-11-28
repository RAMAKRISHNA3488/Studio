import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiCheck } from 'react-icons/fi';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubscribed(true);
        setTimeout(() => {
            setEmail('');
            setSubscribed(false);
        }, 3000);
    };

    return (
        <section id="newsletter" className="section-luxury bg-luxury-gold">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <FiMail className="text-luxury-black text-5xl mx-auto mb-6" />
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-black mb-6">
                        Stay Inspired
                    </h2>
                    <p className="text-xl text-luxury-black/80 mb-8">
                        Join our exclusive community. Get photography tips, special offers, and behind-the-scenes content.
                    </p>

                    {subscribed ? (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-white/20 backdrop-blur-sm p-8 rounded-2xl"
                        >
                            <FiCheck className="text-luxury-black text-5xl mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-luxury-black">Welcome to the family!</h3>
                            <p className="text-luxury-black/80 mt-2">Check your inbox for a special gift.</p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email address"
                                required
                                className="flex-1 px-6 py-4 rounded-lg text-luxury-black placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-luxury-black"
                            />
                            <button
                                type="submit"
                                className="px-8 py-4 bg-luxury-black text-luxury-gold font-bold rounded-lg hover:scale-105 transition-transform"
                            >
                                Subscribe
                            </button>
                        </form>
                    )}

                    <p className="text-sm text-luxury-black/60 mt-6">
                        No spam, ever. Unsubscribe anytime. We respect your privacy.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Newsletter;
