import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, Calendar, HeartPulse, Trophy, CheckCircle } from 'lucide-react';

interface ClubJoinModalProps {
    isOpen: boolean;
    onClose: () => void;
    tierName: string; // 'Elite Training' or 'Social Run Club'
    tierColor?: string; // e.g., 'primary' (orange) or 'green-500'
}

export default function ClubJoinModal({ isOpen, onClose, tierName, tierColor = 'primary' }: ClubJoinModalProps) {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        dob: '',
        gender: 'select',
        runningExperience: 'beginner',
        healthConditions: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsSubmitting(false);
        setIsSuccess(true);

        // Close modal after success message
        setTimeout(() => {
            setIsSuccess(false);
            onClose();
            setFormData({
                fullName: '',
                email: '',
                phone: '',
                dob: '',
                gender: 'select',
                runningExperience: 'beginner',
                healthConditions: '',
            });
        }, 3000);
    };

    // Determine color classes based on prop or default 'primary' (orange) logic
    // We'll use inline styles or specific Tailwind classes if tierColor is flexible, 
    // but for now let's map 'primary' -> orange, 'green' -> green.
    const isGreen = tierColor.includes('green');
    const accentColorInfo = isGreen ? 'text-green-500' : 'text-primary';
    const accentBg = isGreen ? 'bg-green-500 hover:bg-green-600' : 'bg-primary hover:bg-orange-600';
    const focusRing = isGreen ? 'focus:border-green-500 focus:ring-green-500' : 'focus:border-primary focus:ring-primary';

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl z-10"
                    >
                        {/* Header */}
                        <div className="bg-gray-800/50 p-6 flex justify-between items-center border-b border-gray-700">
                            <div>
                                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                    <Trophy className={accentColorInfo} /> Join the Club
                                </h2>
                                <p className="text-gray-400 text-sm mt-1">Applying for <span className={`font-bold ${accentColorInfo}`}>{tierName}</span></p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-gray-700 rounded-full transition-colors text-gray-400 hover:text-white">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Form or Success Message */}
                        <div className="p-6 md:p-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
                            {!isSuccess ? (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        {/* Full Name */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                                <User size={16} /> Full Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                required
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                className={`w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none transition-all placeholder:text-gray-600 ${focusRing}`}
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        {/* Email */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                                <Mail size={16} /> Email Address <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                className={`w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none transition-all placeholder:text-gray-600 ${focusRing}`}
                                                placeholder="john@example.com"
                                            />
                                        </div>

                                        {/* Phone */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                                <Phone size={16} /> Phone Number <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className={`w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none transition-all placeholder:text-gray-600 ${focusRing}`}
                                                placeholder="+977 9800000000"
                                            />
                                        </div>

                                        {/* Gender */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                                <User size={16} /> Gender <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                name="gender"
                                                required
                                                value={formData.gender}
                                                onChange={handleChange}
                                                className={`w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none transition-all cursor-pointer ${focusRing}`}
                                            >
                                                <option value="select" disabled className="bg-gray-800">Select Gender</option>
                                                <option value="male" className="bg-gray-800">Male</option>
                                                <option value="female" className="bg-gray-800">Female</option>
                                                <option value="other" className="bg-gray-800">Other</option>
                                            </select>
                                        </div>

                                        {/* Date of Birth */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                                <Calendar size={16} /> Date of Birth <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="date"
                                                name="dob"
                                                required
                                                value={formData.dob}
                                                onChange={handleChange}
                                                className={`w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none transition-all [color-scheme:dark] ${focusRing}`}
                                            />
                                        </div>

                                        {/* Experience Level */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                                <Trophy size={16} /> Running Experience
                                            </label>
                                            <select
                                                name="runningExperience"
                                                value={formData.runningExperience}
                                                onChange={handleChange}
                                                className={`w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none transition-all cursor-pointer ${focusRing}`}
                                            >
                                                <option value="beginner" className="bg-gray-800">Beginner (0-5K)</option>
                                                <option value="intermediate" className="bg-gray-800">Intermediate (10K-21K)</option>
                                                <option value="advanced" className="bg-gray-800">Advanced (Marathon+)</option>
                                                <option value="elite" className="bg-gray-800">Elite / Ultra</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Health Conditions */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                            <HeartPulse className="text-red-500" size={16} /> Medical Conditions / Allergies
                                        </label>
                                        <textarea
                                            name="healthConditions"
                                            rows={3}
                                            value={formData.healthConditions}
                                            onChange={handleChange}
                                            className={`w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none transition-all placeholder:text-gray-600 ${focusRing}`}
                                            placeholder="Please list any medical conditions or allergies we should be aware of..."
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`w-full ${accentBg} text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 mt-8 disabled:opacity-50 disabled:cursor-not-allowed`}
                                    >
                                        {isSubmitting ? (
                                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <>Confirm Membership <CheckCircle size={20} /></>
                                        )}
                                    </button>
                                </form>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className={`w-20 h-20 ${isGreen ? 'bg-green-500/10' : 'bg-orange-500/10'} rounded-full flex items-center justify-center mx-auto mb-6`}>
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                                        >
                                            <CheckCircle size={40} className={accentColorInfo} />
                                        </motion.div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Welcome to the Club!</h3>
                                    <p className="text-gray-400">Your application for <strong>{tierName}</strong> has been received.</p>
                                    <p className="text-gray-500 text-sm mt-4">We will be in touch shortly via {formData.email}.</p>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
