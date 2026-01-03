import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface RaceCardProps {
    id: string;
    name: string;
    date: string; // ISO String
    location: string;
    description: string;
    image: string;
    distance: string;
    status: 'Upcoming' | 'Completed';
    onRegister?: () => void;
    onViewResults?: () => void;
}

export default function RaceCard({ name, date, location, description, image, distance, status, onRegister, onViewResults }: RaceCardProps) {
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        day: 'numeric', month: 'long', year: 'numeric'
    });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 hover:border-primary transition-all group"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white border border-white/10">
                    {status}
                </div>
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{name}</h3>
                        <div className="flex items-center text-gray-400 text-sm gap-4">
                            <span className="flex items-center gap-1"><Calendar size={14} /> {formattedDate}</span>
                            <span className="flex items-center gap-1"><MapPin size={14} /> {location}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="block text-xl font-black text-accent">{distance}</span>
                    </div>
                </div>

                <p className="text-gray-400 text-sm mb-6 line-clamp-2">{description}</p>

                <button
                    onClick={status === 'Upcoming' ? onRegister : onViewResults}
                    className={`w-full font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 ${status === 'Upcoming'
                            ? 'bg-primary hover:bg-orange-600 text-white shadow-lg shadow-orange-500/20'
                            : 'bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white'
                        }`}
                >
                    {status === 'Upcoming' ? 'Register Now' : 'View Results'} <ArrowRight size={16} />
                </button>
            </div>
        </motion.div>
    );
}
