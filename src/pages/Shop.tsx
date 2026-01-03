import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';

// Mock Products - Expanded
const MOCK_PRODUCTS = [
    {
        _id: '1',
        name: 'NUGO Trail Runner Elite',
        category: 'Shoes',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop'
    },
    {
        _id: '2',
        name: 'Technical Running Tee',
        category: 'Apparel',
        price: 3500,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop'
    },
    {
        _id: '3',
        name: 'Hydration Vest Pro',
        category: 'Gears',
        price: 8500,
        image: 'https://images.unsplash.com/photo-1627483262268-9c96d8a31892?q=80&w=2070&auto=format&fit=crop'
    },
    {
        _id: '4',
        name: 'Performance Socks',
        category: 'Apparel',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=2069&auto=format&fit=crop'
    },
    {
        _id: '5',
        name: 'GPS Watch Ultra',
        category: 'Electronics',
        price: 45000,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop'
    },
    {
        _id: '6',
        name: 'Compression Calibration Sleeves',
        category: 'Apparel',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop'
    }
] as const;

export default function Shop() {
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Derived state for filtering
    const categories = ['All', ...Array.from(new Set(MOCK_PRODUCTS.map(p => p.category)))];
    const filteredProducts = selectedCategory === 'All'
        ? MOCK_PRODUCTS
        : MOCK_PRODUCTS.filter(p => p.category === selectedCategory);

    return (
        <div className="min-h-screen bg-secondary py-12 px-4 pt-32 text-white">
            <div className="container mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-800 pb-8">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-black mb-4 uppercase tracking-tighter">
                            NUGO <span className="text-primary">Store</span>
                        </h1>
                        <p className="text-gray-400 text-lg max-w-md">Premium gear for the Himalayan trails. Tested by elite athletes.</p>
                    </div>
                </div>

                {/* Filters & Grid */}
                <div>
                    {/* Category Tabs */}
                    <div className="flex flex-wrap gap-4 mb-12">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider border transition-all ${selectedCategory === cat
                                    ? 'bg-primary border-primary text-white shadow-lg shadow-orange-500/20'
                                    : 'bg-transparent border-gray-700 text-gray-400 hover:border-white hover:text-white'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        <AnimatePresence mode='popLayout'>
                            {filteredProducts.map(product => (
                                <motion.div
                                    key={product._id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Link to={`/shop/${product._id}`}>
                                        <ProductCard
                                            id={product._id}
                                            name={product.name}
                                            price={product.price}
                                            category={product.category}
                                            image={product.image}
                                        />
                                    </Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-24 text-gray-500">
                            <Search size={48} className="mx-auto mb-4 opacity-50" />
                            <p>No products found in this category.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
