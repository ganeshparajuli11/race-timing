import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
    const [activeTab, setActiveTab] = useState<'General' | 'Organizer'>('General');

    return (
        <div className="min-h-screen bg-secondary py-12 px-4 pt-32">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter text-white">
                        Get in <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-500">Touch</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                        We'd love to hear from you. Whether you're an athlete or an organizer, we're here to help.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="bg-gray-900/80 backdrop-blur-xl p-10 rounded-3xl border border-gray-800 shadow-2xl h-fit space-y-8"
                    >
                        <h3 className="text-2xl font-bold mb-6 text-white border-b border-gray-800 pb-4">Contact Info</h3>

                        <div className="flex items-start gap-5 group">
                            <div className="bg-gray-800 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg">
                                <Phone size={24} />
                            </div>
                            <div>
                                <p className="font-bold text-gray-300 text-sm uppercase tracking-wider mb-1">Phone</p>
                                <p className="text-white text-lg font-medium">+977-9800000000</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-5 group">
                            <div className="bg-gray-800 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg">
                                <Mail size={24} />
                            </div>
                            <div>
                                <p className="font-bold text-gray-300 text-sm uppercase tracking-wider mb-1">Email</p>
                                <p className="text-white text-lg font-medium">info@racetimingnepal.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-5 group">
                            <div className="bg-gray-800 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <p className="font-bold text-gray-300 text-sm uppercase tracking-wider mb-1">Office</p>
                                <p className="text-white text-lg font-medium">Lazimpat, Kathmandu, Nepal</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="lg:col-span-2 bg-gray-900/50 backdrop-blur-xl p-10 rounded-3xl border border-gray-800 shadow-2xl"
                    >
                        <div className="flex gap-6 mb-10 border-b border-gray-800">
                            <button
                                onClick={() => setActiveTab('General')}
                                className={`pb-4 px-2 font-bold text-lg transition-all border-b-2 ${activeTab === 'General' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-white'}`}
                            >
                                General Inquiry
                            </button>
                            <button
                                onClick={() => setActiveTab('Organizer')}
                                className={`pb-4 px-2 font-bold text-lg transition-all border-b-2 ${activeTab === 'Organizer' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-white'}`}
                            >
                                For Race Organizers
                            </button>
                        </div>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">First Name</label>
                                    <input type="text" className="w-full bg-gray-900/50 text-white px-5 py-3 rounded-xl border border-gray-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Last Name</label>
                                    <input type="text" className="w-full bg-gray-900/50 text-white px-5 py-3 rounded-xl border border-gray-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600" placeholder="Doe" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                                <input type="email" className="w-full bg-gray-900/50 text-white px-5 py-3 rounded-xl border border-gray-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600" placeholder="john@example.com" />
                            </div>

                            {activeTab === 'Organizer' && (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Organization / Event Name</label>
                                    <input type="text" className="w-full bg-gray-900/50 text-white px-5 py-3 rounded-xl border border-gray-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600" placeholder="Nepal Trail Series" />
                                </motion.div>
                            )}

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Message</label>
                                <textarea rows={5} className="w-full bg-gray-900/50 text-white px-5 py-3 rounded-xl border border-gray-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600" placeholder="How can we help you?"></textarea>
                            </div>

                            <button type="button" className="w-full bg-primary hover:bg-orange-600 text-white font-black py-4 px-6 rounded-xl shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 uppercase tracking-wider">
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
