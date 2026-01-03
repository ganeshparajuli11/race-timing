import { Share2, Clock, Globe, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';

// Animation Variants
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Services() {
    return (
        <div className="min-h-screen bg-secondary text-white">
            {/* Hero */}
            <div className="relative pt-32 pb-20 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-secondary to-transparent" />

                <div className="container mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter">
                            World-Class <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-500">Race Management</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
                            We provide end-to-end solutions for race organizers, from <span className="text-white font-medium">precision timing systems</span> to <span className="text-white font-medium">global promotion</span>.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Services Grid */}
            <div className="container mx-auto px-4 py-12">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {[
                        {
                            icon: Clock,
                            title: 'Precision Timing',
                            desc: 'RFID chip timing with 99.9% accuracy. Live results, instant splits, and reliable backup systems for high-altitude zones.'
                        },
                        {
                            icon: Globe,
                            title: 'Event Promotion',
                            desc: 'Strategic marketing to our database of 50k+ international athletes. Social media campaigns and global race calendar listings.'
                        },
                        {
                            icon: Shield,
                            title: 'Logistics Support',
                            desc: 'Full-course marking, aid station management, medical safety protocols, and race day operations coordination.'
                        },
                        {
                            icon: Share2,
                            title: 'Media Production',
                            desc: 'Professional sports photography, drone videography, and daily highlight reels to captivate your audience.'
                        },
                    ].map((service, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="relative p-8 rounded-3xl bg-gray-900 border border-gray-800 overflow-hidden group cursor-default shadow-xl"
                        >
                            {/* Hover Gradient Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-gray-800 rounded-2xl rotate-3 group-hover:rotate-6 transition-all duration-300 flex items-center justify-center mb-6 border border-gray-700 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_-5px_var(--primary)]">
                                    <service.icon size={32} className="text-gray-300 group-hover:text-primary transition-colors duration-300" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-sm">{service.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Detailed Feature Section - alternating */}
            <div className="container mx-auto px-4 py-24 space-y-32">
                {/* Feature 1 */}
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1"
                    >
                        <div className="relative rounded-3xl overflow-hidden border border-gray-800 shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent mix-blend-overlay z-10" />
                            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Timing System" className="w-full h-auto" />
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1"
                    >
                        <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight">Tech <span className="text-primary">Driven</span></h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Our proprietary timing hardware is built to withstand extreme temperatures and rugged terrain. We don't just record times; we provide data analytics that help athletes understand their performance.
                        </p>
                        <ul className="space-y-4">
                            {['Real-time Leaderboards', 'Checkpoint Tracking', 'Finisher Certificates'].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-lg font-medium">
                                    <CheckCircle2 className="text-primary" /> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>

            {/* CTA */}
            <div className="relative py-24 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-primary/10" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />

                <div className="container mx-auto relative z-10">
                    <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-[3rem] p-12 md:p-20 text-center border border-gray-700 shadow-2xl relative overflow-hidden group">
                        {/* Animated Gradient Background on Hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tighter">Organizing a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Race?</span></h2>
                            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
                                Let us handle the technicalities so you can focus on creating an unforgettable experience for your runners.
                            </p>
                            <Link to="/organize">
                                <button className="bg-white hover:bg-gray-100 text-secondary font-black py-5 px-10 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all text-lg uppercase tracking-wider flex items-center gap-2 mx-auto">
                                    Request a Proposal <ArrowRight className="text-primary" />
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
