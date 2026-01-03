import { useState, useEffect } from 'react';
import RaceCard from '../components/RaceCard';
import RegistrationModal from '../components/RegistrationModal';
import ResultsModal from '../components/ResultsModal';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useLocation } from 'react-router-dom';

import { useLocationContext } from '../context/LocationContext';

// Mock Data for now - replace with API fetch
const MOCK_EVENTS = [
    {
        _id: '1',
        name: 'Himalayan Ultra',
        date: '2026-03-15',
        location: 'Annapurna, Nepal',
        country: 'Nepal',
        description: 'The ultimate endurance test in the heart of the Himalayas. 50KM and 100KM categories available.',
        image: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?q=80&w=1974&auto=format&fit=crop',
        distance: '50K/100K',
        status: 'Upcoming'
    },
    {
        _id: '2',
        name: 'Kathmandu Trail',
        date: '2026-05-20',
        location: 'Kathmandu, Nepal',
        country: 'Nepal',
        description: 'A scenic trail run through the hills surrounding the valley.',
        image: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?q=80&w=2074&auto=format&fit=crop',
        distance: '10K/21K',
        status: 'Upcoming'
    },
    {
        _id: '3',
        name: 'Everest Marathon 2025',
        date: '2025-05-29',
        location: 'Everest Base Camp',
        country: 'Nepal',
        description: 'The world\'s highest marathon. A historic event.',
        image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=2070&auto=format&fit=crop',
        distance: '42K',
        status: 'Completed'
    },
    {
        _id: '4',
        name: 'Hong Kong 100',
        date: '2026-01-18',
        location: 'New Territories, Hong Kong',
        country: 'Hong Kong',
        description: 'One of the world\'s most popular trail races, part of the Ultra-Trail World Tour.',
        image: 'https://images.unsplash.com/photo-1558369178-6556d97855d0?q=80&w=2070&auto=format&fit=crop',
        distance: '103K',
        status: 'Upcoming'
    },
    {
        _id: '5',
        name: 'Lantau Peak Challenge',
        date: '2026-11-05',
        location: 'Lantau Island, Hong Kong',
        country: 'Hong Kong',
        description: 'A vertical challenge up the second highest peak in Hong Kong.',
        image: 'https://images.unsplash.com/photo-1536787326618-b2de3d537a85?q=80&w=2070&auto=format&fit=crop',
        distance: '23K',
        status: 'Upcoming'
    }
] as const;

// Animation Variants for Staggered Entrance
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 50,
            damping: 15
        }
    }
};

export default function Races() {
    const [filter, setFilter] = useState<'Upcoming' | 'Completed'>('Upcoming');
    const [selectedRace, setSelectedRace] = useState<typeof MOCK_EVENTS[number] | null>(null);
    const [isFormatModalOpen, setIsFormatModalOpen] = useState(false);
    const [isResultsModalOpen, setIsResultsModalOpen] = useState(false);
    const location = useLocation();
    const { country } = useLocationContext();

    const filteredEvents = MOCK_EVENTS.filter(event => {
        const matchesStatus = event.status === filter;
        const matchesCountry = country === 'Global' || event.country === country;
        return matchesStatus && matchesCountry;
    });

    useEffect(() => {
        if (location.state && location.state.openRegister && location.state.raceId) {
            const raceToOpen = MOCK_EVENTS.find(e => e._id === location.state.raceId);
            if (raceToOpen) {
                setSelectedRace(raceToOpen);
                setIsFormatModalOpen(true);
                // Optional: clear state so it doesn't reopen on refresh, though React Router handles this well usually
                window.history.replaceState({}, document.title)
            }
        }
    }, [location]);

    const handleRegister = (event: typeof MOCK_EVENTS[number]) => {
        setSelectedRace(event);
        setIsFormatModalOpen(true);
    };

    const handleViewResults = (event: typeof MOCK_EVENTS[number]) => {
        setSelectedRace(event);
        setIsResultsModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-secondary py-12 px-4 pt-32 text-white">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8 md:mb-0 text-center md:text-left"
                    >
                        <h1 className="text-4xl md:text-6xl font-black mb-4 uppercase tracking-tighter">
                            Race <span className="text-primary">Calendar</span>
                        </h1>
                        <p className="text-gray-400 text-lg max-w-md">Find your next challenge or view past results.</p>
                    </motion.div>

                    {/* Animated Filter Toggle */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-gray-900/50 backdrop-blur-sm p-1.5 rounded-full border border-gray-800 inline-flex relative"
                    >
                        {/* Sliding Background */}
                        <motion.div
                            className="absolute top-1.5 bottom-1.5 bg-primary rounded-full z-0"
                            layoutId="filter-indicator"
                            initial={false}
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            style={{
                                left: filter === 'Upcoming' ? '0.375rem' : '50%',
                                right: filter === 'Upcoming' ? '50%' : '0.375rem',
                                width: 'calc(50% - 0.75rem)'
                            }}
                        />

                        <button
                            onClick={() => setFilter('Upcoming')}
                            className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wider transition-colors duration-200 ${filter === 'Upcoming' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                        >
                            Upcoming
                        </button>
                        <button
                            onClick={() => setFilter('Completed')}
                            className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wider transition-colors duration-200 ${filter === 'Completed' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                        >
                            Past Results
                        </button>
                    </motion.div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode='popLayout'>
                        {filteredEvents.map((event) => (
                            <motion.div
                                key={event._id}
                                layout
                                variants={itemVariants}
                                initial="hidden"
                                animate="visible"
                                exit="hidden"
                            >
                                <RaceCard
                                    id={event._id}
                                    name={event.name}
                                    date={event.date}
                                    location={event.location}
                                    description={event.description}
                                    image={event.image}
                                    distance={event.distance}
                                    status={event.status}
                                    onRegister={() => handleRegister(event)}
                                    onViewResults={() => handleViewResults(event)}
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredEvents.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <p className="text-gray-500 text-xl">No {filter.toLowerCase()} events found.</p>
                    </motion.div>
                )}
            </div>

            {/* Registration Modal */}
            <RegistrationModal
                isOpen={isFormatModalOpen}
                onClose={() => setIsFormatModalOpen(false)}
                raceName={selectedRace?.name || ''}
                raceDate={selectedRace ? new Date(selectedRace.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
            />

            {/* Results Modal */}
            <ResultsModal
                isOpen={isResultsModalOpen}
                onClose={() => setIsResultsModalOpen(false)}
                raceName={selectedRace?.name || ''}
                raceDate={selectedRace ? new Date(selectedRace.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
            />
        </div>
    );
}
