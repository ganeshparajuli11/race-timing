import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Lock, CheckCircle } from 'lucide-react';

export default function Checkout() {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        fullName: '',
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvc: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        country: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 3000));

        setIsProcessing(false);
        setIsSuccess(true);
        clearCart();
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-gray-900 p-12 rounded-3xl border border-gray-800 text-center max-w-lg w-full shadow-2xl"
                >
                    <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle size={48} className="text-green-500" />
                    </div>
                    <h1 className="text-3xl font-black text-white mb-4">Payment Successful!</h1>
                    <p className="text-gray-400 mb-8 text-lg">
                        Thank you for your purchase. A confirmation email has been sent to <strong>{formData.email}</strong>.
                    </p>
                    <button
                        onClick={() => navigate('/shop')}
                        className="bg-primary hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl transition-all"
                    >
                        Return to Shop
                    </button>
                </motion.div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-white mb-4">Your cart is empty</h1>
                    <button onClick={() => navigate('/shop')} className="text-primary hover:underline">Go Shopping</button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-secondary pt-32 pb-12 px-4">
            <div className="container mx-auto max-w-6xl">
                <h1 className="text-4xl font-black text-white mb-12 flex items-center gap-3">
                    <Lock className="text-primary" /> Secure Checkout
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Payment Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-2 space-y-8"
                    >
                        {/* Contact Info */}
                        <section className="bg-gray-900/50 p-8 rounded-3xl border border-gray-700/50">
                            <h2 className="text-xl font-bold text-white mb-6">Contact Information</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        required
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+977 9800000000"
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Shipping Information */}
                        <section className="bg-gray-900/50 p-8 rounded-3xl border border-gray-700/50">
                            <h2 className="text-xl font-bold text-white mb-6">Shipping Information</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Street Address</label>
                                    <input
                                        type="text"
                                        name="address"
                                        required
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="123 Kathmandu Street"
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            required
                                            value={formData.city}
                                            onChange={handleChange}
                                            placeholder="Kathmandu"
                                            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">State / Province</label>
                                        <input
                                            type="text"
                                            name="state"
                                            required
                                            value={formData.state}
                                            onChange={handleChange}
                                            placeholder="Bagmati"
                                            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">ZIP Code</label>
                                        <input
                                            type="text"
                                            name="zip"
                                            required
                                            value={formData.zip}
                                            onChange={handleChange}
                                            placeholder="44600"
                                            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Country</label>
                                    <select
                                        name="country"
                                        required
                                        value={formData.country}
                                        onChange={(e: any) => setFormData({ ...formData, country: e.target.value })}
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all appearance-none"
                                    >
                                        <option value="">Select a country</option>
                                        <option value="NP">Nepal</option>
                                        <option value="IN">India</option>
                                        <option value="US">United States</option>
                                        <option value="UK">United Kingdom</option>
                                        <option value="AU">Australia</option>
                                    </select>
                                </div>
                            </div>
                        </section>

                        {/* Payment Details */}
                        <section className="bg-gray-900/50 p-8 rounded-3xl border border-gray-700/50 relative overflow-hidden">
                            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <CreditCard size={20} /> Payment Method
                            </h2>
                            <div className="absolute top-8 right-8 flex gap-2">
                                {/* Simulated Card Icons */}
                                <div className="h-6 w-10 bg-gray-700 rounded" />
                                <div className="h-6 w-10 bg-gray-700 rounded" />
                            </div>

                            <form id="payment-form" onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Cardholder Name</label>
                                    <input
                                        type="text"
                                        name="cardName"
                                        required
                                        value={formData.cardName}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Card Number</label>
                                    <input
                                        type="text"
                                        name="cardNumber"
                                        required
                                        value={formData.cardNumber}
                                        onChange={handleChange}
                                        placeholder="0000 0000 0000 0000"
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all font-mono"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">Expiry Date</label>
                                        <input
                                            type="text"
                                            name="expiry"
                                            required
                                            value={formData.expiry}
                                            onChange={handleChange}
                                            placeholder="MM/YY"
                                            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all font-mono"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">CVC</label>
                                        <input
                                            type="text"
                                            name="cvc"
                                            required
                                            value={formData.cvc}
                                            onChange={handleChange}
                                            placeholder="123"
                                            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all font-mono"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isProcessing}
                                    className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isProcessing ? (
                                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <>Pay NPR {cartTotal.toLocaleString()}</>
                                    )}
                                </button>
                                <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-1">
                                    <Lock size={12} /> Payments are secure and encrypted.
                                </p>
                            </form>
                        </section>
                    </motion.div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-3xl p-8 sticky top-32 text-gray-900 shadow-2xl"
                        >
                            <h2 className="text-xl font-black mb-6 border-b pb-4">Order Summary</h2>
                            <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar-light">
                                {cart.map(item => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                                            <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                                            <p className="font-bold text-primary mt-1">NPR {(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 pt-6 border-t border-gray-100">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>NPR {cartTotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-medium">Free</span>
                                </div>
                                <div className="flex justify-between text-xl font-black text-gray-900 pt-4 border-t border-gray-100 mt-4">
                                    <span>Total</span>
                                    <span>NPR {cartTotal.toLocaleString()}</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
