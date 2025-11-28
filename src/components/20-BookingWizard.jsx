import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiCheck, FiX } from 'react-icons/fi';

const BookingWizard = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        shootType: '',
        date: '',
        time: '',
        package: '',
        name: '',
        email: '',
        phone: '',
    });

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-6">Select Shoot Type</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {['Portrait', 'Fashion', 'Wedding', 'Commercial'].map((type) => (
                                <button
                                    key={type}
                                    onClick={() => {
                                        setFormData({ ...formData, shootType: type });
                                        nextStep();
                                    }}
                                    className="p-6 bg-luxury-ivory rounded-xl hover:bg-luxury-gold transition-all text-left group"
                                >
                                    <div className="text-xl font-bold mb-2">{type}</div>
                                    <div className="text-sm text-gray-600 group-hover:text-luxury-black">Professional {type.toLowerCase()} photography</div>
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-6">Pick Date & Time</h3>
                        <div className="space-y-4">
                            <input
                                type="date"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                className="w-full p-4 border-2 border-luxury-beige rounded-lg focus:border-luxury-gold outline-none"
                            />
                            <select
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                className="w-full p-4 border-2 border-luxury-beige rounded-lg focus:border-luxury-gold outline-none"
                            >
                                <option value="">Select Time</option>
                                <option value="9am">9:00 AM</option>
                                <option value="11am">11:00 AM</option>
                                <option value="2pm">2:00 PM</option>
                                <option value="4pm">4:00 PM</option>
                            </select>
                        </div>
                        <div className="flex gap-4 mt-6">
                            <button onClick={prevStep} className="btn-luxury-outline">Back</button>
                            <button onClick={nextStep} className="btn-luxury flex-1">Continue</button>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-6">Choose Package</h3>
                        <div className="space-y-4">
                            {[
                                { name: 'Basic', price: '$500', features: ['2 hours', '50 edited photos'] },
                                { name: 'Premium', price: '$800', features: ['4 hours', '100 edited photos', 'Makeup artist'] },
                                { name: 'Elite', price: '$1200', features: ['Full day', 'Unlimited photos', 'Video + Makeup'] },
                            ].map((pkg) => (
                                <button
                                    key={pkg.name}
                                    onClick={() => {
                                        setFormData({ ...formData, package: pkg.name });
                                        nextStep();
                                    }}
                                    className="w-full p-6 bg-luxury-ivory rounded-xl hover:bg-luxury-gold transition-all text-left group"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="text-xl font-bold">{pkg.name}</div>
                                        <div className="text-2xl font-bold text-luxury-gold group-hover:text-luxury-black">{pkg.price}</div>
                                    </div>
                                    <div className="flex gap-2 flex-wrap">
                                        {pkg.features.map((feature, i) => (
                                            <span key={i} className="text-xs bg-white px-2 py-1 rounded">{feature}</span>
                                        ))}
                                    </div>
                                </button>
                            ))}
                        </div>
                        <button onClick={prevStep} className="btn-luxury-outline mt-6">Back</button>
                    </div>
                );
            case 4:
                return (
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-6">Your Details</h3>
                        <div className="space-y-4">
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full p-4 border-2 border-luxury-beige rounded-lg focus:border-luxury-gold outline-none"
                            />
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full p-4 border-2 border-luxury-beige rounded-lg focus:border-luxury-gold outline-none"
                            />
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full p-4 border-2 border-luxury-beige rounded-lg focus:border-luxury-gold outline-none"
                            />
                        </div>
                        <div className="flex gap-4 mt-6">
                            <button onClick={prevStep} className="btn-luxury-outline">Back</button>
                            <button onClick={nextStep} className="btn-luxury flex-1">Complete Booking</button>
                        </div>
                    </div>
                );
            case 5:
                return (
                    <div className="text-center py-8">
                        <div className="w-20 h-20 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-6">
                            <FiCheck className="text-luxury-black text-4xl" />
                        </div>
                        <h3 className="text-3xl font-serif font-bold mb-4">Booking Confirmed!</h3>
                        <p className="text-gray-600 mb-6">
                            We've sent a confirmation to {formData.email}
                        </p>
                        <div className="bg-luxury-ivory p-6 rounded-xl text-left max-w-md mx-auto">
                            <div className="space-y-2">
                                <div><span className="font-bold">Shoot Type:</span> {formData.shootType}</div>
                                <div><span className="font-bold">Date:</span> {formData.date}</div>
                                <div><span className="font-bold">Time:</span> {formData.time}</div>
                                <div><span className="font-bold">Package:</span> {formData.package}</div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <section id="booking" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="heading-luxury">
                        Book in <span className="text-gradient">60 Seconds</span>
                    </h2>
                    <p className="subheading-luxury">
                        Quick and easy booking process. No hassle, just creativity.
                    </p>
                </motion.div>

                <div className="max-w-2xl mx-auto">
                    {/* Progress Bar */}
                    {step < 5 && (
                        <div className="mb-8">
                            <div className="flex justify-between mb-2">
                                {[1, 2, 3, 4].map((s) => (
                                    <div
                                        key={s}
                                        className={`w-1/4 h-2 rounded-full mx-1 ${s <= step ? 'bg-luxury-gold' : 'bg-luxury-beige'
                                            }`}
                                    />
                                ))}
                            </div>
                            <div className="text-center text-sm text-gray-600">
                                Step {step} of 4
                            </div>
                        </div>
                    )}

                    {/* Step Content */}
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-white p-8 rounded-2xl shadow-xl"
                    >
                        {renderStep()}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BookingWizard;
