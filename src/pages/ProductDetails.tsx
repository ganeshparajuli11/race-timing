import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowLeft, Star, Truck, ShieldCheck, RefreshCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useEffect, useState } from 'react';

// Reusing Mock Data logic (simulation of API)
const MOCK_PRODUCTS = [
    {
        _id: '1',
        name: 'NUGO Trail Runner Elite',
        category: 'Shoes',
        price: 15000,
        description: 'Engineered for the roughest terrains, the Trail Runner Elite features Vibram Megagrip soles and a reinforced toe cap. Lightweight, breathable, and virtually indestructible.',
        features: ['Vibram Megagrip Sole', 'Reinforced Toe Cap', 'Breathable Mesh Upper', '5mm Lugs for Traction'],
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop',
        rating: 4.8,
        reviews: 124
    },
    {
        _id: '2',
        name: 'Technical Running Tee',
        category: 'Apparel',
        price: 3500,
        description: 'Ultra-lightweight moisture-wicking fabric keeps you dry and comfortable during intense ultra-marathons. Features anti-chafe seams and reflective details.',
        features: ['Moisture Wicking', 'Anti-Odor Technology', 'Reflective Strips', 'Flatlock Seams'],
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop',
        rating: 4.6,
        reviews: 89
    },
    {
        _id: '3',
        name: 'Hydration Vest Pro',
        category: 'Gears',
        price: 8500,
        description: 'Carry everything you need for 50K+ runs. Includes 2x 500ml soft flasks, trekking pole holders, and a weather-resistant phone pocket.',
        features: ['12L Capacity', '2x 500ml Soft Flasks Included', 'Pole Holders', 'Secure Phone Pocket'],
        image: 'https://images.unsplash.com/photo-1627483262268-9c96d8a31892?q=80&w=2070&auto=format&fit=crop',
        rating: 4.9,
        reviews: 210
    },
    {
        _id: '4',
        name: 'Performance Socks',
        category: 'Apparel',
        price: 1200,
        description: 'Merino wool blend for temperature regulation and blister prevention. Targeted cushioning in high-impact areas.',
        features: ['Merino Wool Blend', 'Blister Prevention', 'Arch Support', 'Seamless Toe'],
        image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=2069&auto=format&fit=crop',
        rating: 4.7,
        reviews: 156
    }
];

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState<typeof MOCK_PRODUCTS[0] | null>(null);

    useEffect(() => {
        // Simulate API fetch
        const found = MOCK_PRODUCTS.find(p => p._id === id);
        if (found) {
            setProduct(found);
        }
    }, [id]);

    if (!product) {
        return <div className="min-h-screen bg-secondary pt-32 text-center text-white">Loading product...</div>;
    }

    return (
        <div className="min-h-screen bg-secondary py-12 px-4 pt-32 text-white">
            <div className="container mx-auto">
                <button
                    onClick={() => navigate('/shop')}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                >
                    <ArrowLeft size={20} /> Back to Shop
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-gray-800 rounded-3xl overflow-hidden border border-gray-700 shadow-2xl relative"
                    >
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover min-h-[500px]" />
                        <div className="absolute top-4 left-4 bg-primary text-white text-sm font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            {product.category}
                        </div>
                    </motion.div>

                    {/* Product Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col h-full"
                    >
                        <div className="mb-6">
                            <h1 className="text-4xl lg:text-5xl font-black mb-4">{product.name}</h1>
                            <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
                                <span className="flex items-center gap-1 text-yellow-400 font-bold">
                                    <Star size={18} fill="currentColor" /> {product.rating}
                                </span>
                                <span>|</span>
                                <span>{product.reviews} Reviews</span>
                            </div>
                            <p className="text-3xl font-bold text-primary mb-8">NPR {product.price.toLocaleString()}</p>
                            <p className="text-gray-300 text-lg leading-relaxed mb-8">{product.description}</p>
                        </div>

                        {/* Features */}
                        <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 mb-8">
                            <h3 className="font-bold text-white mb-4 uppercase text-sm tracking-wider">Key Features</h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                                {product.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                                        <span className="w-1.5 h-1.5 bg-primary rounded-full" /> {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <div className="text-center p-4 bg-gray-900 rounded-xl border border-gray-800">
                                <Truck className="mx-auto text-gray-400 mb-2" size={24} />
                                <span className="text-xs text-gray-500 font-medium">Fast Delivery</span>
                            </div>
                            <div className="text-center p-4 bg-gray-900 rounded-xl border border-gray-800">
                                <ShieldCheck className="mx-auto text-gray-400 mb-2" size={24} />
                                <span className="text-xs text-gray-500 font-medium">Secure Payment</span>
                            </div>
                            <div className="text-center p-4 bg-gray-900 rounded-xl border border-gray-800">
                                <RefreshCcw className="mx-auto text-gray-400 mb-2" size={24} />
                                <span className="text-xs text-gray-500 font-medium">Easy Returns</span>
                            </div>
                        </div>

                        {/* Add to Cart */}
                        <div className="mt-auto">
                            <button
                                onClick={() => addToCart({
                                    id: product._id,
                                    name: product.name,
                                    price: product.price,
                                    image: product.image,
                                    category: product.category
                                })}
                                className="w-full bg-white hover:bg-gray-200 text-black font-bold text-xl py-5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-3 transform hover:-translate-y-1"
                            >
                                <ShoppingBag size={24} /> Add to Cart
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
