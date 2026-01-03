import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight, RotateCcw } from 'lucide-react';
import { useCart, type CartItem } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useState, useRef } from 'react';

export default function CartDrawer() {
    const { cart, removeFromCart, updateQuantity, cartTotal, isCartOpen, toggleCart, addToCart } = useCart();
    const navigate = useNavigate();
    const [lastRemoved, setLastRemoved] = useState<CartItem | null>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleCheckout = () => {
        toggleCart();
        navigate('/checkout');
    };

    const handleRemove = (item: CartItem) => {
        setLastRemoved(item);
        removeFromCart(item.id);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setLastRemoved(null), 5000);
    };

    const handleUndo = () => {
        if (lastRemoved) {
            addToCart(lastRemoved);
            setLastRemoved(null);
            if (timerRef.current) clearTimeout(timerRef.current);
        }
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 z-[70] w-full max-w-md bg-gray-900 border-l border-gray-800 shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-900/50 backdrop-blur-md">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <ShoppingBag className="text-primary" /> Your Cart
                            </h2>
                            <button onClick={toggleCart} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 overflow-x-hidden relative">
                            {cart.length === 0 && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-60 z-0"
                                >
                                    <ShoppingBag size={64} className="text-gray-600 mb-4" />
                                    <p className="text-gray-400 text-lg">Your cart is empty.</p>
                                    <button onClick={toggleCart} className="mt-4 text-primary hover:underline">Continue Shopping</button>
                                </motion.div>
                            )}

                            <div className="space-y-6 relative z-10">
                                <AnimatePresence mode="popLayout">
                                    {cart.map(item => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, x: 100 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 200 }}
                                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                            key={item.id}
                                            className="flex gap-4 bg-gray-800/50 p-4 rounded-xl border border-gray-700/50"
                                        >
                                            <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-gray-700">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="font-bold text-white text-sm line-clamp-1">{item.name}</h3>
                                                    <p className="text-gray-400 text-xs">{item.category}</p>
                                                </div>
                                                <div className="flex justify-between items-end mt-2">
                                                    <div className="flex items-center gap-3 bg-gray-800 rounded-lg p-1 border border-gray-700">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="text-white text-sm font-mono w-4 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-bold text-primary">NPR {(item.price * item.quantity).toLocaleString()}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleRemove(item)}
                                                className="text-gray-500 hover:text-red-500 self-start p-1 transition-colors group"
                                            >
                                                <Trash2 size={18} className="group-hover:scale-110 transition-transform" />
                                            </button>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Footer & Undo Toast */}
                        <div className="relative z-10">
                            <AnimatePresence>
                                {lastRemoved && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 20 }}
                                        className="absolute bottom-[calc(100%+10px)] left-4 right-4 bg-gray-800 text-white p-4 rounded-xl shadow-2xl flex justify-between items-center border border-gray-700 z-50"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-700 shrink-0">
                                                <img src={lastRemoved.image} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <div className="text-sm">
                                                <p className="text-gray-300">Removed <span className="text-white font-bold">{lastRemoved.name}</span></p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={handleUndo}
                                            className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1.5 rounded-lg text-sm font-bold transition-colors"
                                        >
                                            <RotateCcw size={14} /> Undo
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {cart.length > 0 && (
                                <div className="p-6 border-t border-gray-800 bg-gray-900/95 backdrop-blur-md space-y-4">
                                    <div className="flex justify-between items-center text-lg font-bold text-white">
                                        <span>Total</span>
                                        <span>NPR {cartTotal.toLocaleString()}</span>
                                    </div>
                                    <p className="text-xs text-center text-gray-500">Shipping and taxes calculated at checkout.</p>
                                    <button
                                        onClick={handleCheckout}
                                        className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                                    >
                                        Proceed to Checkout <ArrowRight size={20} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
