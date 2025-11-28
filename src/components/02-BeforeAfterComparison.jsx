import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BeforeAfterComparison = () => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);

    const comparisons = [
        {
            title: "Portrait Retouching",
            before: "https://via.placeholder.com/800x600/cccccc/999999?text=Before",
            after: "https://via.placeholder.com/800x600/D4AF37/ffffff?text=After",
        },
        {
            title: "Color Grading",
            before: "https://via.placeholder.com/800x600/cccccc/999999?text=Before",
            after: "https://via.placeholder.com/800x600/D4AF37/ffffff?text=After",
        },
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderPosition(percent);
    };

    return (
        <section id="before-after" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Our Editing <span className="text-gradient">Mastery</span>
                    </h2>
                    <p className="subheading-luxury">
                        See the transformation. Drag the slider to reveal our professional editing process.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {/* Comparison Slider */}
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl mb-8"
                        onMouseMove={handleMouseMove}
                        onMouseDown={() => setIsDragging(true)}
                        onMouseUp={() => setIsDragging(false)}
                        onMouseLeave={() => setIsDragging(false)}
                    >
                        {/* After Image (Full) */}
                        <img
                            src={comparisons[activeIndex].after}
                            alt="After editing"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        {/* Before Image (Clipped) */}
                        <div
                            className="absolute inset-0 overflow-hidden"
                            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                        >
                            <img
                                src={comparisons[activeIndex].before}
                                alt="Before editing"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>

                        {/* Slider Handle */}
                        <div
                            className="absolute top-0 bottom-0 w-1 bg-luxury-gold cursor-ew-resize"
                            style={{ left: `${sliderPosition}%` }}
                        >
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center shadow-lg">
                                <div className="flex gap-1">
                                    <div className="w-0.5 h-6 bg-white"></div>
                                    <div className="w-0.5 h-6 bg-white"></div>
                                </div>
                            </div>
                        </div>

                        {/* Labels */}
                        <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm px-4 py-2 rounded-lg">
                            <span className="text-white text-sm font-semibold">BEFORE</span>
                        </div>
                        <div className="absolute top-4 right-4 bg-luxury-gold/90 backdrop-blur-sm px-4 py-2 rounded-lg">
                            <span className="text-luxury-black text-sm font-semibold">AFTER</span>
                        </div>
                    </motion.div>

                    {/* Thumbnails */}
                    <div className="flex gap-4 justify-center">
                        {comparisons.map((item, index) => (
                            <motion.button
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeIndex === index
                                        ? 'bg-luxury-gold text-luxury-black'
                                        : 'bg-luxury-beige text-luxury-black hover:bg-luxury-gold/50'
                                    }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {item.title}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BeforeAfterComparison;
