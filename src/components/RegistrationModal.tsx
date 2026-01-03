import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, Calendar, HeartPulse, Trophy } from 'lucide-react';

interface RegistrationModalProps {
    isOpen: boolean;
    onClose: () => void;
    raceName: string;
    raceDate: string;
}

export default function RegistrationModal({ isOpen, onClose, raceName, raceDate }: RegistrationModalProps) {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        dob: '',
        gender: 'select',
        emergencyName: '',
        emergencyPhone: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
                emergencyName: '',
                emergencyPhone: '',
            });
        }, 3000);
    };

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
                                    <Trophy className="text-primary" /> Event Registration
                                </h2>
                                <p className="text-gray-400 text-sm mt-1">Registering for <span className="text-primary font-bold">{raceName}</span> on {raceDate}</p>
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
                                                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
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
                                                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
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
                                                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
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
                                                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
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
                                                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all [color-scheme:dark]"
                                            />
                                        </div>
                                    </div>

                                    {/* Emergency Contact Section */}
                                    <div className="pt-4 border-t border-gray-700">
                                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                            <HeartPulse className="text-red-500" /> Emergency Contact
                                        </h3>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-gray-400">Contact Name <span className="text-red-500">*</span></label>
                                                <input
                                                    type="text"
                                                    name="emergencyName"
                                                    required
                                                    value={formData.emergencyName}
                                                    onChange={handleChange}
                                                    className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                                                    placeholder="Relative / Friend"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-gray-400">Contact Number <span className="text-red-500">*</span></label>
                                                <input
                                                    type="tel"
                                                    name="emergencyPhone"
                                                    required
                                                    value={formData.emergencyPhone}
                                                    onChange={handleChange}
                                                    className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                                                    placeholder="Emergency Number"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-orange-500/20 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <>Confirm Registration <ArrowRight size={20} /></>
                                        )}
                                    </button>
                                </form>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                                        >
                                            <Trophy size={40} className="text-green-500" />
                                        </motion.div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Registration Successful!</h3>
                                    <p className="text-gray-400">You have successfully registered for <strong>{raceName}</strong>.</p>
                                    <p className="text-gray-500 text-sm mt-4">A confirmation email has been sent to {formData.email}.</p>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

// Helper component for icon
function ArrowRight({ size }: { size: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    )
}
