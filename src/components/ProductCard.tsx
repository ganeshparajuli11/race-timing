import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
}

export default function ProductCard({ name, price, category, image }: ProductCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-xl overflow-hidden shadow-lg group"
        >
            <div className="relative h-64 overflow-hidden bg-gray-100">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-secondary text-white text-xs font-bold px-2 py-1 rounded uppercase">
                    {category}
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-gray-900 font-bold text-lg mb-1">{name}</h3>
                <div className="flex justify-between items-center mt-4">
                    <span className="text-primary font-black text-xl">NPR {price.toLocaleString()}</span>
                    <button className="bg-gray-900 hover:bg-primary text-white p-2 rounded-full transition-colors">
                        <ShoppingCart size={20} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
