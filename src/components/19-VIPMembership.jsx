import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiStar } from 'react-icons/fi';

const VIPMembership = () => {
    const benefits = [
        'Unlimited studio access',
        'Exclusive premium themes',
        'Monthly free photoshoots',
        'Priority editing (24hr turnaround)',
        'Custom backdrop design',
        'Private VIP lounge access',
        'Dedicated account manager',
        'Members-only events',
        '20% off all add-ons',
        'Complimentary prints',
    ];

    const tiers = [
        {
            name: 'GOLD',
            price: '$299',
            period: 'per month',
            shoots: '2 Sessions/Month',
            color: 'luxury-gold'
        },
        {
            name: 'PLATINUM',
            price: '$499',
            period: 'per month',
            shoots: '4 Sessions/Month',
            color: 'gray-300',
            popular: true
        },
        {
            name: 'DIAMOND',
            price: '$799',
            period: 'per month',
            shoots: 'Unlimited Sessions',
            color: 'blue-200'
        },
    ];

    return (
        <section id="vip" className="section-luxury bg-luxury-black text-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <FiStar className="text-luxury-gold text-5xl mx-auto mb-6" />
                    <h2 className="heading-luxury text-white">
                        VIP <span className="text-gradient">Membership</span>
                    </h2>
                    <p className="subheading-luxury text-luxury-beige">
                        Exclusive access for our most valued clients. Unlimited creativity, premium perks.
                    </p>
                </motion.div>

                {/* Membership Tiers */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {tiers.map((tier, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative bg-white/5 backdrop-blur-sm p-8 rounded-3xl border-2 ${tier.popular ? 'border-luxury-gold scale-105' : 'border-white/10'
                                } hover-lift`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-luxury-gold text-luxury-black px-6 py-1 rounded-full text-sm font-bold">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className={`text-${tier.color} text-2xl font-bold mb-2`}>{tier.name}</div>
                            <div className="mb-6">
                                <span className="text-4xl font-bold">{tier.price}</span>
                                <span className="text-luxury-beige">/{tier.period}</span>
                            </div>
                            <div className="text-luxury-gold font-semibold mb-6">{tier.shoots}</div>

                            <button className={`w-full py-3 rounded-lg font-bold transition-all ${tier.popular
                                    ? 'bg-luxury-gold text-luxury-black hover:scale-105'
                                    : 'bg-white/10 text-white hover:bg-white/20'
                                }`}>
                                Join {tier.name}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Benefits */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm p-12 rounded-3xl"
                >
                    <h3 className="text-3xl font-serif font-bold text-center mb-8 text-luxury-gold">
                        All Memberships Include
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <FiCheck className="text-luxury-gold flex-shrink-0" />
                                <span className="text-luxury-beige">{benefit}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default VIPMembership;
