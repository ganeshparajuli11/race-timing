import { useState, useMemo } from 'react';
import { Search, Image, PlayCircle, X, Download, Share2, Facebook, Instagram, Twitter, ChevronLeft, Calendar, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data
const MOCK_ALBUMS = [
    {
        id: '1',
        title: 'Himalayan Ultra 2024',
        date: 'Oct 15, 2024',
        location: 'Annapurna Base Camp',
        cover: 'https://images.unsplash.com/photo-1552674605-469455954e60?q=80&w=2067&auto=format&fit=crop',
        count: 450
    },
    {
        id: '2',
        title: 'Kathmandu Trail Series',
        date: 'Sept 22, 2024',
        location: 'Shivapuri National Park',
        cover: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop',
        count: 128
    },
    {
        id: '3',
        title: 'Everest Marathon',
        date: 'May 29, 2024',
        location: 'Everest Base Camp',
        cover: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?q=80&w=2074&auto=format&fit=crop',
        count: 856
    }
];

const MOCK_MEDIA = [
    { id: 1, type: 'photo', url: 'https://images.unsplash.com/photo-1552674605-469455954e60?q=80&w=2067&auto=format&fit=crop', event: 'Himalayan Ultra 2024', bib: '102', albumId: '1' },
    { id: 2, type: 'photo', url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop', event: 'Kathmandu Trail Series', bib: '55', albumId: '2' },
    { id: 3, type: 'video', url: 'https://images.unsplash.com/photo-1516214104703-d870798883c5?q=80&w=2070&auto=format&fit=crop', event: 'Himalayan Ultra 2024', bib: 'Runners', albumId: '1' },
    { id: 4, type: 'photo', url: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?q=80&w=2074&auto=format&fit=crop', event: 'Everest Marathon', bib: '10', albumId: '3' },
    { id: 5, type: 'photo', url: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=2070&auto=format&fit=crop', event: 'Kathmandu Trail Series', bib: '88', albumId: '2' },
    { id: 6, type: 'photo', url: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?q=80&w=1974&auto=format&fit=crop', event: 'Himalayan Ultra 2024', bib: '102', albumId: '1' },
    // Fillers for demo
    { id: 7, type: 'photo', url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop', event: 'Kathmandu Trail Series', bib: '12', albumId: '2' },
    { id: 8, type: 'photo', url: 'https://images.unsplash.com/photo-1552674605-469455954e60?q=80&w=2067&auto=format&fit=crop', event: 'Himalayan Ultra 2024', bib: '105', albumId: '1' },
];

export default function Gallery() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState<'All' | 'Photo' | 'Video'>('All');
    const [selectedAlbum, setSelectedAlbum] = useState<typeof MOCK_ALBUMS[0] | null>(null);
    const [selectedItem, setSelectedItem] = useState<typeof MOCK_MEDIA[0] | null>(null);
    const [showShareMenu, setShowShareMenu] = useState(false);

    // Filter Logic
    const filteredAlbums = useMemo(() => {
        if (!searchTerm) return MOCK_ALBUMS;
        const lowerSearch = searchTerm.toLowerCase();

        return MOCK_ALBUMS.filter(album => {
            // Check title match
            if (album.title.toLowerCase().includes(lowerSearch)) return true;

            // Check if any media in this album matches the bib search
            const hasMatchingMedia = MOCK_MEDIA.some(media =>
                media.albumId === album.id && media.bib.toLowerCase().includes(lowerSearch)
            );
            return hasMatchingMedia;
        });
    }, [searchTerm]);

    const activeMedia = useMemo(() => {
        if (!selectedAlbum) return [];
        let media = MOCK_MEDIA.filter(item => item.albumId === selectedAlbum.id);

        // Apply filters inside album
        if (filterType !== 'All') {
            media = media.filter(item => item.type.toLowerCase() === filterType.toLowerCase());
        }

        // If searching by Bib inside album, filter by bib
        if (searchTerm) {
            media = media.filter(item =>
                item.bib.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.event.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return media;
    }, [selectedAlbum, filterType, searchTerm]);


    const handleShare = (platform: string) => {
        console.log(`Sharing ${selectedItem?.id} on ${platform}`);
        setShowShareMenu(false);
    };

    const handleDownload = async () => {
        if (!selectedItem) return;
        try {
            const response = await fetch(selectedItem.url);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `race-timing-${selectedItem.event.replace(/\s+/g, '-')}-${selectedItem.bib}.${selectedItem.type === 'video' ? 'mp4' : 'jpg'}`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            window.open(selectedItem.url, '_blank');
        }
    };

    return (
        <div className="min-h-screen bg-secondary py-12 px-4 pt-32">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-7xl font-black mb-6 uppercase tracking-tighter text-white">
                        Media <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-500">Archive</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                        {selectedAlbum ? `Viewing ${selectedAlbum.title}` : 'Search by Bib Number or Event Name to find your photos.'}
                    </p>
                </motion.div>

                {/* Search & Filter */}
                <div className="max-w-3xl mx-auto mb-16 space-y-8">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-orange-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search by Bib # or Event Name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-gray-900/80 backdrop-blur-xl text-white pl-14 pr-6 py-5 rounded-full border border-gray-700/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600 shadow-xl relative z-10"
                        />
                    </div>
                </div>

                {/* Content Area */}
                <AnimatePresence mode='wait'>
                    {!selectedAlbum ? (
                        /* ALBUMS GRID */
                        <motion.div
                            key="albums"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {filteredAlbums.map(album => (
                                <div
                                    key={album.id}
                                    onClick={() => { setSelectedAlbum(album); setSearchTerm(''); /* Clear search on enter? Optional */ }}
                                    className="group cursor-pointer rounded-2xl bg-gray-900 border border-gray-800 overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10"
                                >
                                    <div className="relative h-64 overflow-hidden">
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                                        <img src={album.cover} alt={album.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white z-20 flex items-center gap-1 border border-white/10">
                                            <Image size={12} /> {album.count} items
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{album.title}</h3>
                                        <div className="flex flex-col gap-2 text-sm text-gray-400">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} className="text-primary" /> {album.date}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapPin size={14} className="text-primary" /> {album.location}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    ) : (
                        /* SINGLE ALBUM VIEW */
                        <motion.div
                            key="media"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                                <button
                                    onClick={() => setSelectedAlbum(null)}
                                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group self-start"
                                >
                                    <div className="p-2 rounded-full bg-gray-900 group-hover:bg-primary/20 transition-colors">
                                        <ChevronLeft size={20} />
                                    </div>
                                    <span className="font-medium">Back to Albums</span>
                                </button>

                                <div className="flex gap-4">
                                    {['All', 'Photo', 'Video'].map((type) => (
                                        <button
                                            key={type}
                                            onClick={() => setFilterType(type as any)}
                                            className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${filterType === type
                                                ? 'bg-primary text-white shadow-[0_0_20px_-5px_var(--primary)]'
                                                : 'bg-gray-900/50 text-gray-400 border border-gray-700 hover:border-gray-500 hover:text-white'
                                                }`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                <AnimatePresence mode='popLayout'>
                                    {activeMedia.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            onClick={() => setSelectedItem(item)}
                                            className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square bg-gray-900 border border-gray-800 shadow-md hover:shadow-xl hover:border-primary/50 transition-all duration-300"
                                        >
                                            <img
                                                src={item.url}
                                                alt={`${item.event} - Bib ${item.bib}`}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                <p className="text-primary font-bold uppercase text-xs tracking-wider flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Bib: {item.bib}
                                                </p>
                                            </div>

                                            {item.type === 'video' && (
                                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                                    <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                                                        <PlayCircle size={24} className="text-white ml-0.5" />
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            {activeMedia.length === 0 && (
                                <div className="text-center py-20 bg-gray-900/30 rounded-3xl border border-gray-800/50 border-dashed">
                                    <p className="text-gray-500 font-light">No media found matching your filters in this album.</p>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Lightbox Modal (Same as before) */}
            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
                        onClick={() => setSelectedItem(null)}
                    >
                        <button
                            className="absolute top-6 right-6 p-2 bg-gray-800/50 rounded-full text-white hover:bg-gray-700 transition-colors z-50"
                            onClick={(e) => { e.stopPropagation(); setSelectedItem(null); }}
                        >
                            <X size={32} />
                        </button>

                        <div
                            className="relative max-w-5xl max-h-[90vh] w-full rounded-xl overflow-hidden shadow-2xl flex flex-col items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {selectedItem.type === 'video' ? (
                                <video
                                    src={selectedItem.url}
                                    controls
                                    autoPlay
                                    className="max-w-full max-h-[80vh] object-contain bg-black"
                                    poster={selectedItem.url}
                                />
                            ) : (
                                <img
                                    src={selectedItem.url}
                                    alt={selectedItem.event}
                                    className="max-w-full max-h-[80vh] object-contain bg-black"
                                />
                            )}

                            <div className="w-full bg-black/40 backdrop-blur-md p-6 absolute bottom-0 flex justify-between items-center text-white">
                                <div>
                                    <h3 className="font-bold text-lg">{selectedItem.event}</h3>
                                    <p className="text-primary text-sm">Bib: {selectedItem.bib}</p>
                                </div>
                                <div className="flex gap-3">
                                    <div className="relative">
                                        <button
                                            className="p-3 bg-gray-800 rounded-full hover:bg-primary transition-colors"
                                            onClick={() => setShowShareMenu(!showShareMenu)}
                                        >
                                            <Share2 size={20} />
                                        </button>
                                        {showShareMenu && (
                                            <div className="absolute bottom-full right-0 mb-2 bg-gray-900 border border-gray-700 rounded-xl p-2 shadow-xl min-w-[140px]">
                                                <button onClick={() => handleShare('Facebook')} className="flex items-center gap-3 p-2 w-full hover:bg-gray-800 rounded-lg text-sm text-gray-300">
                                                    <Facebook size={16} /> Facebook
                                                </button>
                                                <button onClick={() => handleShare('Twitter')} className="flex items-center gap-3 p-2 w-full hover:bg-gray-800 rounded-lg text-sm text-gray-300">
                                                    <Twitter size={16} /> Twitter
                                                </button>
                                                <button onClick={() => handleShare('Instagram')} className="flex items-center gap-3 p-2 w-full hover:bg-gray-800 rounded-lg text-sm text-gray-300">
                                                    <Instagram size={16} /> Instagram
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <button
                                        className="p-3 bg-gray-800 rounded-full hover:bg-white hover:text-black transition-colors"
                                        onClick={handleDownload}
                                    >
                                        <Download size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
