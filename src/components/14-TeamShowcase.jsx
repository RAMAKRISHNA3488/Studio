import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiMail } from 'react-icons/fi';

const TeamShowcase = () => {
    const team = [
        {
            name: 'Alexander Chen',
            role: 'Lead Photographer',
            specialty: 'Fashion & Editorial',
            experience: '12 years',
            image: 'https://via.placeholder.com/400x500/D4AF37/ffffff?text=AC',
            awards: 'International Photography Award Winner',
        },
        {
            name: 'Sophia Martinez',
            role: 'Videographer & Editor',
            specialty: 'Cinematic Videography',
            experience: '8 years',
            image: 'https://via.placeholder.com/400x500/E7DCC9/333333?text=SM',
            awards: 'Vimeo Staff Pick Featured',
        },
        {
            name: 'David Kim',
            role: 'Retouching Specialist',
            specialty: 'Advanced Post-Production',
            experience: '10 years',
            image: 'https://via.placeholder.com/400x500/D4AF37/ffffff?text=DK',
            awards: 'Adobe Creative Resident',
        },
    ];

    return (
        <section id="team" className="section-luxury bg-white">
            <div className="container-luxury">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-luxury">
                        Meet Our <span className="text-gradient">Team</span>
                    </h2>
                    <p className="subheading-luxury">
                        Award-winning professionals dedicated to bringing your vision to life.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="relative overflow-hidden rounded-2xl mb-6 hover-lift">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                    <div className="flex gap-4">
                                        <a href="#" className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                                            <FiInstagram className="text-luxury-black" />
                                        </a>
                                        <a href="#" className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                                            <FiMail className="text-luxury-black" />
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <h3 className="text-2xl font-serif font-bold mb-2">{member.name}</h3>
                            <p className="text-luxury-gold font-semibold mb-2">{member.role}</p>
                            <div className="space-y-1 text-sm text-gray-600">
                                <p><span className="font-semibold">Specialty:</span> {member.specialty}</p>
                                <p><span className="font-semibold">Experience:</span> {member.experience}</p>
                                <p className="text-luxury-gold italic">{member.awards}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamShowcase;
