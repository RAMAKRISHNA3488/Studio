import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';

const PricingCalculator = () => {
    const [config, setConfig] = useState({
        shootType: 'portrait',
        hours: 2,
        location: 'studio',
        outfits: 1,
        makeup: false,
        videography: false,
        drone: false,
        album: false,
    });

    const pricing = {
        shootType: {
            portrait: 300,
            fashion: 500,
            wedding: 1000,
            commercial: 800,
        },
        hourlyRate: 150,
        services: {
            makeup: 200,
            videography: 500,
            drone: 300,
            album: 400,
        }
    };

    const calculateTotal = () => {
        let total = pricing.shootType[config.shootType];
        total += config.hours * pricing.hourlyRate;
        if (config.location === 'outdoor') total += 200;
        total += config.outfits * 50;
        if (config.makeup) total += pricing.services.makeup;
        if (config.videography) total += pricing.services.videography;
        if (config.drone) total += pricing.services.drone;
        if (config.album) total += pricing.services.album;
        return total;
    };

    const updateConfig = (key, value) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    return (
        <section id="pricing" className="section-luxury bg-luxury-beige">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Transparent <span className="text-gradient">Pricing</span>
                    </h2>
                    <p className="subheading-luxury">
                        Customize your package and see the cost instantly.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
                    <div className="grid lg:grid-cols-2">
                        {/* Configuration Panel */}
                        <div className="p-8 space-y-6">
                            <h3 className="text-2xl font-serif font-bold mb-6">Configure Your Session</h3>

                            {/* Shoot Type */}
                            <div>
                                <label className="block font-semibold mb-2">Shoot Type</label>
                                <select
                                    value={config.shootType}
                                    onChange={(e) => updateConfig('shootType', e.target.value)}
                                    className="w-full p-3 border-2 border-luxury-beige rounded-lg focus:border-luxury-gold outline-none"
                                >
                                    <option value="portrait">Portrait</option>
                                    <option value="fashion">Fashion</option>
                                    <option value="wedding">Wedding</option>
                                    <option value="commercial">Commercial</option>
                                </select>
                            </div>

                            {/* Hours */}
                            <div>
                                <label className="block font-semibold mb-2">Hours: {config.hours}</label>
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => updateConfig('hours', Math.max(1, config.hours - 1))}
                                        className="p-2 bg-luxury-gold rounded-lg"
                                    >
                                        <FiMinus />
                                    </button>
                                    <div className="flex-1 h-2 bg-luxury-beige rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-luxury-gold transition-all"
                                            style={{ width: `${(config.hours / 8) * 100}%` }}
                                        />
                                    </div>
                                    <button
                                        onClick={() => updateConfig('hours', Math.min(8, config.hours + 1))}
                                        className="p-2 bg-luxury-gold rounded-lg"
                                    >
                                        <FiPlus />
                                    </button>
                                </div>
                            </div>

                            {/* Location */}
                            <div>
                                <label className="block font-semibold mb-2">Location</label>
                                <div className="grid grid-cols-2 gap-4">
                                    {['studio', 'outdoor'].map(loc => (
                                        <button
                                            key={loc}
                                            onClick={() => updateConfig('location', loc)}
                                            className={`p-3 rounded-lg font-semibold transition-all ${config.location === loc
                                                    ? 'bg-luxury-gold text-luxury-black'
                                                    : 'bg-luxury-beige hover:bg-luxury-gold/50'
                                                }`}
                                        >
                                            {loc.charAt(0).toUpperCase() + loc.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Add-ons */}
                            <div>
                                <label className="block font-semibold mb-3">Premium Add-ons</label>
                                <div className="space-y-2">
                                    {[
                                        { key: 'makeup', label: 'Professional Makeup', price: 200 },
                                        { key: 'videography', label: 'Videography', price: 500 },
                                        { key: 'drone', label: 'Drone Footage', price: 300 },
                                        { key: 'album', label: 'Printed Album', price: 400 },
                                    ].map(addon => (
                                        <label key={addon.key} className="flex items-center justify-between p-3 bg-luxury-ivory rounded-lg cursor-pointer hover:bg-luxury-gold/10 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={config[addon.key]}
                                                    onChange={(e) => updateConfig(addon.key, e.target.checked)}
                                                    className="w-5 h-5"
                                                />
                                                <span>{addon.label}</span>
                                            </div>
                                            <span className="text-luxury-gold font-semibold">+${addon.price}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Price Summary */}
                        <div className="bg-luxury-gold p-8 flex flex-col justify-center">
                            <h3 className="text-2xl font-serif font-bold mb-8">Your Investment</h3>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between">
                                    <span>Base Package</span>
                                    <span className="font-semibold">${pricing.shootType[config.shootType]}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>{config.hours} Hours</span>
                                    <span className="font-semibold">${config.hours * pricing.hourlyRate}</span>
                                </div>
                                {config.location === 'outdoor' && (
                                    <div className="flex justify-between">
                                        <span>Outdoor Location</span>
                                        <span className="font-semibold">+$200</span>
                                    </div>
                                )}
                                {Object.entries(pricing.services).map(([key, price]) =>
                                    config[key] && (
                                        <div key={key} className="flex justify-between">
                                            <span className="capitalize">{key}</span>
                                            <span className="font-semibold">+${price}</span>
                                        </div>
                                    )
                                )}
                            </div>

                            <div className="border-t-2 border-luxury-black pt-6 mb-8">
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-serif font-bold">Total</span>
                                    <span className="text-4xl font-serif font-bold">${calculateTotal()}</span>
                                </div>
                            </div>

                            <button className="w-full py-4 bg-luxury-black text-luxury-gold font-bold rounded-lg hover:scale-105 transition-transform">
                                Book This Package
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingCalculator;
