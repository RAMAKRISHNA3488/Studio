import React from 'react';
import { motion } from 'framer-motion';
import { FiCamera, FiEdit, FiAward } from 'react-icons/fi';

const Masterclass = () => {
    const courses = [
        {
            icon: <FiCamera />,
            title: 'Photography Workshop',
            duration: '2 Days',
            price: '$500',
            topics: ['Lighting mastery', 'Composition techniques', 'Camera settings']
        },
        {
            icon: <FiEdit />,
            title: 'Editing Masterclass',
            duration: '1 Day',
            price: '$300',
            topics: ['Lightroom workflow', 'Advanced retouching', 'Color grading']
        },
        {
            icon: <FiAward />,
            title: 'Business of Photography',
            duration: '1 Day',
            price: '$250',
            topics: ['Pricing strategies', 'Client management', 'Marketing']
        },
    ];

    return (
        <section id="masterclass" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Learn From <span className="text-gradient">The Best</span>
                    </h2>
                    <p className="subheading-luxury">
                        Master the art of photography with our expert-led workshops and courses.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {courses.map((course, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-luxury-ivory p-8 rounded-2xl shadow-lg hover-lift"
                        >
                            <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center mb-6">
                                <div className="text-luxury-black text-2xl">{course.icon}</div>
                            </div>

                            <h3 className="text-2xl font-serif font-bold mb-2">{course.title}</h3>
                            <div className="flex justify-between items-center mb-6 text-sm text-gray-600">
                                <span>{course.duration}</span>
                                <span className="text-2xl font-bold text-luxury-gold">{course.price}</span>
                            </div>

                            <div className="space-y-2 mb-6">
                                {course.topics.map((topic, i) => (
                                    <div key={i} className="text-gray-700">• {topic}</div>
                                ))}
                            </div>

                            <button className="btn-luxury w-full">Enroll Now</button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Masterclass;
