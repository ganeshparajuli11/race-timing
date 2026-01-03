import { motion } from 'framer-motion';
import { Send, Calendar, MapPin, Users, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function OrganizeRace() {
    const [formData, setFormData] = useState({
        organizerName: '',
        email: '',
        phone: '',
        raceName: '',
        raceDate: '',
        location: '',
        participants: '',
        services: [] as string[],
        message: ''
    });

    const servicesList = [
        'Precision Timing (RFID)',
        'Event Promotion',
        'Logistics Support',
        'Media Production',
        'Course Marking',
        'Medical Support'
    ];

    const toggleService = (service: string) => {
        setFormData(prev => ({
            ...prev,
            services: prev.services.includes(service)
                ? prev.services.filter(s => s !== service)
                : [...prev.services, service]
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle submission logic here (console log for now)
        console.log('Proposal Request:', formData);
        alert('Thank you! We will get back to you shortly.');
    };

    return (
        <div className="min-h-screen bg-secondary text-white pt-32 pb-20 px-4">
            {/* Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-gray-900 to-transparent" />
            </div>

            <div className="container mx-auto max-w-5xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter">
                        Organize Your <span className="text-primary">Race</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Partner with Nepal's premier race management team. Tell us about your event, and we'll tailor a world-class solution for you.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Information / Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="lg:col-span-1 space-y-8"
                    >
                        <div className="bg-gray-900/50 backdrop-blur-md p-8 rounded-3xl border border-gray-800">
                            <h3 className="text-2xl font-bold mb-6 text-white">Why Partner With Us?</h3>
                            <ul className="space-y-4">
                                {[
                                    '99.9% Timing Accuracy',
                                    'Access to 50k+ Athletes',
                                    'Full Logistics Handling',
                                    'Professional Media Coverage'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <CheckCircle2 className="text-primary shrink-0" size={20} />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-gradient-to-br from-primary to-orange-600 p-8 rounded-3xl shadow-lg text-white">
                            <h3 className="text-2xl font-bold mb-4">Direct Contact</h3>
                            <p className="mb-2 opacity-90">Prefer to speak directly?</p>
                            <p className="text-2xl font-black mb-6">+977 980-1234567</p>
                            <p className="text-sm opacity-75">Mon - Fri, 9am - 6pm</p>
                        </div>
                    </motion.div>

                    {/* Form Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="lg:col-span-2"
                    >
                        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-3xl p-8 md:p-10 border border-gray-800 shadow-2xl relative overflow-hidden group">
                            {/* Form Background Accent */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Organizer / Organization</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-600"
                                        placeholder="Or your full name"
                                        value={formData.organizerName}
                                        onChange={e => setFormData({ ...formData, organizerName: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-600"
                                        placeholder="contact@organization.com"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Phone Number</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-600"
                                        placeholder="+977 ..."
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="h-px bg-gray-800 my-8" />

                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Calendar className="text-primary" size={20} /> Event Details
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Race Name (Tentative)</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-600"
                                        placeholder="e.g. Kathmandu Valley Ultra"
                                        value={formData.raceName}
                                        onChange={e => setFormData({ ...formData, raceName: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Estimated Date</label>
                                    <input
                                        type="date"
                                        className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all [color-scheme:dark]"
                                        value={formData.raceDate}
                                        onChange={e => setFormData({ ...formData, raceDate: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                        <input
                                            type="text"
                                            className="w-full bg-gray-800 border-gray-700 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-600"
                                            placeholder="City, District"
                                            value={formData.location}
                                            onChange={e => setFormData({ ...formData, location: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Est. Participants</label>
                                    <div className="relative">
                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                        <select
                                            className="w-full bg-gray-800 border-gray-700 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
                                            value={formData.participants}
                                            onChange={e => setFormData({ ...formData, participants: e.target.value })}
                                        >
                                            <option value="" disabled>Select range</option>
                                            <option value="<100">Less than 100</option>
                                            <option value="100-500">100 - 500</option>
                                            <option value="500-1000">500 - 1,000</option>
                                            <option value="1000+">1,000+</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Services Required</label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {servicesList.map(service => (
                                        <div
                                            key={service}
                                            onClick={() => toggleService(service)}
                                            className={`
                                                flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all
                                                ${formData.services.includes(service)
                                                    ? 'bg-primary/20 border-primary text-white'
                                                    : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'}
                                            `}
                                        >
                                            <div className={`
                                                w-5 h-5 rounded border flex items-center justify-center transition-colors
                                                ${formData.services.includes(service) ? 'bg-primary border-primary' : 'border-gray-500'}
                                            `}>
                                                {formData.services.includes(service) && <CheckCircle2 size={14} className="text-white" />}
                                            </div>
                                            <span className="text-sm font-medium">{service}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2 mb-8">
                                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Additional Details</label>
                                <textarea
                                    className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-600 min-h-[120px]"
                                    placeholder="Tell us more about your vision, specific requirements, or any questions you have..."
                                    value={formData.message}
                                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>

                            <button type="submit" className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 group">
                                Submit Proposal Request <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
