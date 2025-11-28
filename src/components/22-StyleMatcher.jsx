import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiZap } from 'react-icons/fi';

const StyleMatcher = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [recommendations, setRecommendations] = useState(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result);
                // Simulate AI processing
                setTimeout(() => {
                    setRecommendations({
                        lighting: 'Dramatic side lighting with golden hour warmth',
                        poses: ['Three-quarter turn', 'Over-the-shoulder glance', 'Dynamic movement'],
                        colors: ['Earth tones', 'Warm neutrals', 'Gold accents'],
                        background: 'Textured studio backdrop with depth'
                    });
                }, 2000);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <section id="style-matcher" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <FiZap className="text-luxury-gold text-5xl mx-auto mb-6" />
                    <h2 className="heading-luxury">
                        AI Style <span className="text-gradient">Matcher</span>
                    </h2>
                    <p className="subheading-luxury">
                        Upload a reference photo and get instant styling recommendations.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Upload Area */}
                        <div>
                            <label className="block w-full h-96 border-4 border-dashed border-luxury-gold rounded-2xl flex items-center justify-center cursor-pointer hover:bg-luxury-ivory transition-colors">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="hidden"
                                />
                                {selectedImage ? (
                                    <img src={selectedImage} alt="Uploaded" className="w-full h-full object-cover rounded-2xl" />
                                ) : (
                                    <div className="text-center">
                                        <FiUpload className="text-luxury-gold text-5xl mx-auto mb-4" />
                                        <div className="text-xl font-semibold text-luxury-black">Upload Reference Photo</div>
                                        <div className="text-gray-600 mt-2">Drag & drop or click to browse</div>
                                    </div>
                                )}
                            </label>
                        </div>

                        {/* Recommendations */}
                        <div className="bg-luxury-ivory p-8 rounded-2xl">
                            {recommendations ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="space-y-6"
                                >
                                    <div>
                                        <h3 className="font-bold text-luxury-gold mb-2">Recommended Lighting</h3>
                                        <p className="text-gray-700">{recommendations.lighting}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-luxury-gold mb-2">Best Poses</h3>
                                        <div className="space-y-1">
                                            {recommendations.poses.map((pose, i) => (
                                                <div key={i} className="text-gray-700">• {pose}</div>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-luxury-gold mb-2">Color Palette</h3>
                                        <div className="flex gap-2">
                                            {recommendations.colors.map((color, i) => (
                                                <span key={i} className="bg-white px-3 py-1 rounded-full text-sm">{color}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-luxury-gold mb-2">Background Style</h3>
                                        <p className="text-gray-700">{recommendations.background}</p>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400">
                                    Upload an image to see AI recommendations
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StyleMatcher;
