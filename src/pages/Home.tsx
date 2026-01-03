import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import heroVideo1 from '../assets/hero-video.mp4';
import heroVideo2 from '../assets/hero-video-2.mp4';
import heroVideo3 from '../assets/hero-video-3.mp4';
import { useState } from 'react';
import { ArrowRight, Trophy, Users, Timer } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const HERO_VIDEOS = [heroVideo1, heroVideo2, heroVideo3];

interface SectionProps {
    children: React.ReactNode;
    className?: string;
}

function Section({ children, className }: SectionProps) {
    return <section className={`min-h-[50vh] relative flex items-center justify-center overflow-hidden py-20 ${className}`}>{children}</section>;
}

export default function Home() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const navigate = useNavigate();
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [loadedVideos, setLoadedVideos] = useState<boolean[]>([false, false, false]);

    // Cycle videos when they end
    const handleVideoEnd = () => {
        setCurrentVideoIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
    };

    const handleVideoLoad = (index: number) => {
        setLoadedVideos(prev => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
        });
    };

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <div className="h-screen w-full relative overflow-hidden flex items-center justify-center bg-gray-900">
                {/* Background Video Carousel */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/40 z-10" /> {/* Slightly lighter overlay for visibility */}
                    <AnimatePresence mode='popLayout'>
                        {HERO_VIDEOS.map((videoSrc, index) => (
                            index === currentVideoIndex && (
                                <motion.div
                                    key={videoSrc}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 1 }}
                                    className="absolute inset-0"
                                >
                                    <video
                                        autoPlay
                                        muted
                                        playsInline
                                        className="w-full h-full object-cover"
                                        onCanPlayThrough={() => handleVideoLoad(index)}
                                        onEnded={handleVideoEnd}
                                    >
                                        <source src={videoSrc} type="video/mp4" />
                                    </video>
                                </motion.div>
                            )
                        ))}
                    </AnimatePresence>
                </div>

                {/* Loading State / Fallback Background - Only show if current video isn't loaded */}
                {!loadedVideos[currentVideoIndex] && (
                    <div className="absolute inset-0 bg-gray-900 z-0 flex items-center justify-center">
                        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
                    </div>
                )}

                <motion.div style={{ y: y1 }} className="relative z-20 text-center px-4 max-w-4xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight"
                    >
                        TiminG <span className="text-secondary-foreground text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Every Trail</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light"
                    >
                        Nepal's Premier Race Timing & Management Solution. Precision engineering for the highest altitudes.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link to="/races">
                            <button className="w-full sm:w-auto bg-primary hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2">
                                Explore Events <ArrowRight size={20} />
                            </button>
                        </Link>
                        <Link to="/services">
                            <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-bold py-4 px-8 rounded-full transition-all">
                                For Organizers
                            </button>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Features / Intro */}
            <Section className="bg-black text-white py-32">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">
                            Why <span className="text-primary">NUGO?</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl mx-auto">
                            We combine cutting-edge technology with deep-rooted passion for the mountains to deliver unforgettable race experiences.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Timer,
                                title: 'Precision Timing',
                                desc: 'RFID chip timing systems accurate to the millisecond. Reliability you can trust in the most extreme Himalayan conditions.'
                            },
                            {
                                icon: Users,
                                title: 'Vibrant Community',
                                desc: 'Join a growing network of over 5,000+ athletes. We foster a community that trains together, races together, and celebrates together.'
                            },
                            {
                                icon: Trophy,
                                title: 'World Class Events',
                                desc: 'From local 5K fun runs to grueling 100K ultra-marathons. We organize and manage the most prestigious and challenging races in Nepal.'
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -10 }}
                                className="relative p-10 rounded-3xl bg-gray-900 border border-gray-800 overflow-hidden group cursor-default"
                            >
                                {/* Hover Gradient Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10">
                                    <div className="w-20 h-20 mx-auto bg-gray-800 rounded-2xl rotate-3 group-hover:rotate-6 transition-all duration-300 flex items-center justify-center mb-8 border border-gray-700 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_-5px_var(--primary)]">
                                        <feature.icon size={40} className="text-gray-300 group-hover:text-primary transition-colors duration-300" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">{feature.title}</h3>
                                    <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Upcoming Events Preview */}
            <Section className="bg-secondary relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
                <div className="container mx-auto px-4 z-10 relative">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-2 text-white"><span className="text-primary">Upcoming</span> Races</h2>
                            <p className="text-gray-400">Challenge yourself in the mountains.</p>
                        </div>
                        <Link to="/races" className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors font-bold">
                            View All Calendar <ArrowRight size={20} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                onClick={() => navigate('/races', { state: { openRegister: true, raceId: i.toString() } })}
                                className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 hover:border-primary transition-colors group cursor-pointer"
                            >
                                <div className="h-48 bg-gray-700 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gray-600 animate-pulse" />
                                    <img
                                        src={`https://images.unsplash.com/photo-${i === 1 ? '1533240332313-0db49b459ad6' : i === 2 ? '1452626038306-9aae5e071dd3' : '1552674605-469455954e60'}?q=80&w=800&auto=format&fit=crop`}
                                        alt="Race"
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 relative z-10"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Oct 24, 2026</div>
                                    <h3 className="text-xl font-bold mb-2 text-white">
                                        {i === 1 ? 'Himalayan Ultra' : i === 2 ? 'Kathmandu Trail' : 'Everest Marathon'} {2026}
                                    </h3>
                                    <p className="text-gray-400 mb-4 text-sm">Kathmandu, Nepal • 50KM, 20KM</p>
                                    <button
                                        className="text-white text-sm font-semibold group-hover:text-primary transition-colors flex items-center gap-1"
                                    >
                                        Register Now <ArrowRight size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="mt-8 text-center md:hidden">
                        <Link to="/races" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors font-bold">
                            View All Calendar <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </Section>
        </div>
    );
}
