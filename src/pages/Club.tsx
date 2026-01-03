import { useState } from 'react';
import { User, Trophy, Calendar } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import ClubJoinModal from '../components/ClubJoinModal';
import { useLocationContext } from '../context/LocationContext';

// Animation Variants
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Club() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTier, setSelectedTier] = useState<{ name: string; color: string }>({ name: '', color: '' });
    const { country } = useLocationContext();

    const handleJoin = (tierName: string, tierColor: string) => {
        setSelectedTier({ name: tierName, color: tierColor });
        setIsModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-secondary text-white">
            {/* Hero */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden pt-16">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552674605-469455954e60?q=80&w=2067&auto=format&fit=crop')] bg-cover bg-center opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent" />

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-center px-4"
                >
                    <h1 className="text-5xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-400 mb-6 uppercase tracking-tighter">
                        NUGO <span className="text-white">Club</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-light">
                        Train with champions. Run with purpose. Join the elite community of Himalayan athletes.
                    </p>
                </motion.div>
            </div>

            {/* Stats Section */}
            <div className="container mx-auto px-4 -mt-20 relative z-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {[
                        {
                            icon: User,
                            value: '500+',
                            label: 'Active Members',
                            desc: 'Join a thriving community of dedicated athletes pushing their limits on the trails.'
                        },
                        {
                            icon: Trophy,
                            value: '120+',
                            label: 'Podium Finishes',
                            desc: 'Our members consistently dominate local and international trail running events.'
                        },
                        {
                            icon: Calendar,
                            value: '5+',
                            label: 'Weekly Events',
                            desc: 'From interval training to long weekend runs, there is always a session to join.'
                        },
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            className="relative p-8 rounded-3xl bg-gray-900/90 backdrop-blur-xl border border-gray-800 overflow-hidden group cursor-default shadow-2xl"
                        >
                            {/* Hover Gradient Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10 text-center">
                                <div className="w-20 h-20 mx-auto bg-gray-800 rounded-2xl rotate-3 group-hover:rotate-6 transition-all duration-300 flex items-center justify-center mb-6 border border-gray-700 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_-5px_var(--primary)]">
                                    <stat.icon size={36} className="text-gray-300 group-hover:text-primary transition-colors duration-300" />
                                </div>
                                <h3 className="text-4xl font-black text-white mb-2 group-hover:text-primary transition-colors">{stat.value}</h3>
                                <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">{stat.label}</p>
                                <p className="text-gray-400 text-sm leading-relaxed">{stat.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Membership Tiers / Activities */}
            <div className="container mx-auto px-4 py-24">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-center mb-16 uppercase tracking-tight">Train With <span className="text-primary">Us</span></motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Filtered display based on country */}
                        {(country === 'Global' || country === 'Nepal') && (
                            <motion.div variants={itemVariants} className="bg-gray-900 rounded-3xl overflow-hidden group shadow-2xl border border-gray-800 hover:border-primary/30 transition-all duration-300">
                                <div className="h-72 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10 opacity-60" />
                                    <img src="https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=2070&auto=format&fit=crop" alt="Training" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div className="p-10 relative z-20 -mt-10">
                                    <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50">
                                        <h3 className="text-3xl font-black mb-4 uppercase italic">Elite Training (NP)</h3>
                                        <p className="text-gray-400 mb-8 leading-relaxed">
                                            Designed for serious athletes aiming for ultra-marathons and high-altitude races.
                                            Includes personalized coaching, nutrition plans, and lactate threshold testing.
                                        </p>
                                        <ul className="space-y-4 mb-8 text-gray-300">
                                            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-primary rounded-full"></div> <span className="font-medium">5 days/week guided runs</span></li>
                                            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-primary rounded-full"></div> <span className="font-medium">Quarterly performance review</span></li>
                                            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-primary rounded-full"></div> <span className="font-medium">Access to gym facilities</span></li>
                                        </ul>
                                        <button
                                            onClick={() => handleJoin('Elite Training', 'primary')}
                                            className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all uppercase tracking-wider flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_-5px_var(--primary)]"
                                        >
                                            Join Elite Squad
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {(country === 'Global' || country === 'Hong Kong') && (
                            <motion.div variants={itemVariants} className="bg-gray-900 rounded-3xl overflow-hidden group shadow-2xl border border-gray-800 hover:border-red-500/30 transition-all duration-300">
                                <div className="h-72 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10 opacity-60" />
                                    <img src="https://images.unsplash.com/photo-1516713802951-625a666e8573?q=80&w=2072&auto=format&fit=crop" alt="HK Training" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div className="p-10 relative z-20 -mt-10">
                                    <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50">
                                        <h3 className="text-3xl font-black mb-4 uppercase italic">Urban Trail (HK)</h3>
                                        <p className="text-gray-400 mb-8 leading-relaxed">
                                            Master the concrete jungle and the peaks of Hong Kong.
                                            Specializing in stair training and heat acclimatization.
                                        </p>
                                        <ul className="space-y-4 mb-8 text-gray-300">
                                            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-red-500 rounded-full"></div> <span className="font-medium">Night City Runs</span></li>
                                            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-red-500 rounded-full"></div> <span className="font-medium">Stair Repeat Sessions</span></li>
                                            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-red-500 rounded-full"></div> <span className="font-medium">Island Hopping Runs</span></li>
                                        </ul>
                                        <button
                                            onClick={() => handleJoin('Urban Trail (HK)', 'red')}
                                            className="w-full bg-gray-800 hover:bg-red-600 hover:text-white text-red-500 border border-red-500/30 font-bold py-4 rounded-xl transition-all uppercase tracking-wider"
                                        >
                                            Join Squad
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {(country === 'Global' || country === 'Nepal') && (
                            <motion.div variants={itemVariants} className="bg-gray-900 rounded-3xl overflow-hidden group shadow-2xl border border-gray-800 hover:border-green-500/30 transition-all duration-300">
                                <div className="h-72 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10 opacity-60" />
                                    <img src="https://images.unsplash.com/photo-1473691955023-da1c49c95c78?q=80&w=2070&auto=format&fit=crop" alt="CommunityRun" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div className="p-10 relative z-20 -mt-10">
                                    <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50">
                                        <h3 className="text-3xl font-black mb-4 uppercase italic">Social Run Club</h3>
                                        <p className="text-gray-400 mb-8 leading-relaxed">
                                            For enthusiasts who love running and coffee. Join our Saturday morning runs
                                            around Kathmandu valley followed by breakfast and networking.
                                        </p>
                                        <ul className="space-y-4 mb-8 text-gray-300">
                                            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-green-500 rounded-full"></div> <span className="font-medium">Weekly Saturday Runs (5K/10K)</span></li>
                                            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-green-500 rounded-full"></div> <span className="font-medium">Social Events & Networking</span></li>
                                            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-green-500 rounded-full"></div> <span className="font-medium">Club T-Shirt included</span></li>
                                        </ul>
                                        <button
                                            onClick={() => handleJoin('Social Run Club', 'green')}
                                            className="w-full bg-gray-800 hover:bg-green-600 hover:text-white text-green-500 border border-green-500/30 font-bold py-4 rounded-xl transition-all uppercase tracking-wider"
                                        >
                                            Join Community
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Club Join Modal */}
            <ClubJoinModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                tierName={selectedTier.name}
                tierColor={selectedTier.color}
            />
        </div>
    );
}
