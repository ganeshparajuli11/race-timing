import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, Timer, Medal, Search, Download } from 'lucide-react';

interface ResultsModalProps {
    isOpen: boolean;
    onClose: () => void;
    raceName: string;
    raceDate: string;
}

// Mock Results Data
const MOCK_RESULTS = [
    { rank: 1, name: "Aarav Sharma", bib: "102", time: "03:45:12", category: "Male Open", country: "NPL" },
    { rank: 2, name: "Sarah Jenkins", bib: "045", time: "03:52:08", category: "Female Open", country: "USA" },
    { rank: 3, name: "Dorje Lama", bib: "211", time: "04:01:33", category: "Male Open", country: "NPL" },
    { rank: 4, name: "Michael Chen", bib: "089", time: "04:12:45", category: "Male Open", country: "CHN" },
    { rank: 5, name: "Priya Patel", bib: "156", time: "04:15:20", category: "Female Open", country: "IND" },
    { rank: 6, name: "John Smith", bib: "023", time: "04:22:10", category: "Male Veteran", country: "GBR" },
    { rank: 7, name: "Pemba Sherpa", bib: "301", time: "04:28:55", category: "Male Open", country: "NPL" },
    { rank: 8, name: "Emma Wilson", bib: "077", time: "04:35:40", category: "Female Open", country: "AUS" },
    { rank: 9, name: "Rajesh Kumar", bib: "112", time: "04:42:15", category: "Male Veteran", country: "IND" },
    { rank: 10, name: "Lisa Anderson", bib: "054", time: "04:50:30", category: "Female Veteran", country: "USA" },
];

export default function ResultsModal({ isOpen, onClose, raceName, raceDate }: ResultsModalProps) {
    // Click outside to close (Optional implementation typically used here)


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
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="bg-gray-800/50 p-6 flex justify-between items-center border-b border-gray-700 shrink-0">
                            <div>
                                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                    <Trophy className="text-primary" /> Race Results
                                </h2>
                                <p className="text-gray-400 text-sm mt-1">
                                    <span className="text-primary font-bold">{raceName}</span> • {raceDate}
                                </p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-gray-700 rounded-full transition-colors text-gray-400 hover:text-white">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Search & Actions Bar */}
                        <div className="p-6 pb-2 shrink-0">
                            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                                <div className="relative w-full md:w-96">
                                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        placeholder="Search by name or bib number..."
                                        className="w-full bg-gray-800 border border-gray-700 rounded-full py-2.5 pl-12 pr-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm transition-all placeholder:text-gray-500"
                                    />
                                </div>
                                <button className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 px-4 py-2.5 rounded-full transition-colors order-first md:order-last border border-gray-700">
                                    <Download size={16} /> Download CSV
                                </button>
                            </div>
                        </div>

                        {/* Results Table */}
                        <div className="p-6 overflow-y-auto custom-scrollbar grow">
                            <div className="overflow-x-auto rounded-xl border border-gray-800">
                                <table className="w-full text-left text-sm text-gray-400">
                                    <thead className="bg-gray-800/80 text-gray-200 uppercase font-bold text-xs sticky top-0 backdrop-blur-md">
                                        <tr>
                                            <th className="px-6 py-4">Rank</th>
                                            <th className="px-6 py-4">Athlete</th>
                                            <th className="px-6 py-4">Bib</th>
                                            <th className="px-6 py-4">Category</th>
                                            <th className="px-6 py-4 text-right">Time</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800 bg-gray-900/40">
                                        {MOCK_RESULTS.map((result) => (
                                            <motion.tr
                                                key={result.rank}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: result.rank * 0.05 }}
                                                className={`hover:bg-gray-800/50 transition-colors ${result.rank <= 3 ? 'bg-gradient-to-r from-primary/5 to-transparent' : ''}`}
                                            >
                                                <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                                                    {result.rank === 1 && <Medal size={20} className="text-yellow-400" />}
                                                    {result.rank === 2 && <Medal size={20} className="text-gray-400" />}
                                                    {result.rank === 3 && <Medal size={20} className="text-amber-600" />}
                                                    {result.rank > 3 && <span className="w-5 text-center">{result.rank}</span>}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="font-bold text-white">{result.name}</div>
                                                    <div className="text-xs opacity-70">{result.country}</div>
                                                </td>
                                                <td className="px-6 py-4 font-mono text-primary">{result.bib}</td>
                                                <td className="px-6 py-4">{result.category}</td>
                                                <td className="px-6 py-4 text-right font-mono font-bold text-white flex items-center justify-end gap-2">
                                                    <Timer size={14} className="text-gray-500" /> {result.time}
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
