import React from 'react';
import { motion } from 'framer-motion';
import { FiGift } from 'react-icons/fi';

const GiftCards = () => {
    const giftOptions = [
        { amount: '$250', occasion: 'Birthdays', color: '#D4AF37' },
        { amount: '$500', occasion: 'Anniversaries', color: '#E7DCC9' },
        { amount: '$750', occasion: 'Baby Showers', color: '#FAF7F2' },
        { amount: 'Custom', occasion: 'Any Occasion', color: '#0B0B0B' },
    ];

    return (
        <section id="gift-cards" className="section-luxury bg-luxury-beige">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <FiGift className="text-luxury-gold text-5xl mx-auto mb-6" />
                    <h2 className="heading-luxury">
                        Gift <span className="text-gradient">Vouchers</span>
                    </h2>
                    <p className="subheading-luxury">
                        Give the gift of memories. Perfect for any special occasion.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {giftOptions.map((gift, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 text-center shadow-lg hover-lift cursor-pointer group"
                        >
                            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: gift.color }}>
                                <FiGift className="text-white text-2xl" />
                            </div>
                            <div className="text-3xl font-bold text-luxury-gold mb-2">{gift.amount}</div>
                            <div className="text-gray-600 mb-4">{gift.occasion}</div>
                            <button className="btn-luxury-outline w-full group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all">
                                Purchase
                            </button>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg"
                >
                    <h3 className="text-2xl font-serif font-bold mb-4">How It Works</h3>
                    <div className="text-left space-y-2 text-gray-700">
                        <p>✓ Choose your gift amount</p>
                        <p>✓ Receive beautifully designed digital voucher via email</p>
                        <p>✓ Recipient can book any session within 12 months</p>
                        <p>✓ Valid for all services and add-ons</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default GiftCards;
