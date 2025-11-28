import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiFacebook, FiTwitter, FiYoutube, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const footerLinks = {
        Services: ['Portrait Photography', 'Wedding Photography', 'Fashion Shoots', 'Commercial Photography', 'Video Production'],
        Company: ['About Us', 'Our Team', 'Awards', 'Careers', 'Press Kit'],
        Resources: ['Blog', 'Photography Tips', 'Pricing Guide', 'FAQ', 'Client Portal'],
        Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Refund Policy'],
    };

    const socialLinks = [
        { icon: <FiInstagram />, url: '#', label: 'Instagram' },
        { icon: <FiFacebook />, url: '#', label: 'Facebook' },
        { icon: <FiTwitter />, url: '#', label: 'Twitter' },
        { icon: <FiYoutube />, url: '#', label: 'YouTube' },
    ];

    return (
        <footer className="bg-luxury-black text-white relative overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-luxury-gold to-transparent" />

            <div className="container-luxury py-20">
                {/* Main Footer Content */}
                <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <h3 className="text-3xl font-serif font-bold text-gradient mb-4">
                            LUXURY STUDIO
                        </h3>
                        <p className="text-luxury-beige mb-6 leading-relaxed">
                            Creating timeless memories through the art of luxury photography.
                            Award-winning professionals dedicated to excellence.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3 text-luxury-beige">
                            <div className="flex items-center gap-3">
                                <FiPhone className="text-luxury-gold" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <FiMail className="text-luxury-gold" />
                                <span>hello@luxurystudio.com</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <FiMapPin className="text-luxury-gold" />
                                <span>123 Photography Lane, NY 10001</span>
                            </div>
                        </div>
                    </div>

                    {/* Links Columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="font-bold text-luxury-gold mb-4">{title}</h4>
                            <ul className="space-y-2">
                                {links.map((link, index) => (
                                    <li key={index}>
                                        <a
                                            href="#"
                                            className="text-luxury-beige hover:text-luxury-gold transition-colors"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Social Media & Bottom Bar */}
                <div className="border-t border-luxury-beige/20 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        {/* Social Links */}
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.url}
                                    aria-label={social.label}
                                    className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-luxury-gold transition-all group"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <div className="text-luxury-gold group-hover:text-luxury-black transition-colors">
                                        {social.icon}
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        {/* Copyright */}
                        <div className="text-luxury-beige text-sm text-center">
                            © 2024 Luxury Studio. All rights reserved. Crafted with ❤️ for photography lovers.
                        </div>

                        {/* Scroll to Top */}
                        <motion.button
                            onClick={scrollToTop}
                            className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                            whileHover={{ y: -5 }}
                        >
                            <FiArrowUp className="text-luxury-black text-xl" />
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Subtle Background Pattern */}
            <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-gradient-radial from-luxury-gold/5 to-transparent blur-3xl" />
        </footer>
    );
};

export default Footer;
