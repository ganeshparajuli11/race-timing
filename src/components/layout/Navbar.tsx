import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Globe } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { useCart } from '../../context/CartContext';
import { useLocationContext } from '../../context/LocationContext';
import CartDrawer from '../shop/CartDrawer';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { toggleCart, cartCount } = useCart();
    const { country, setCountry } = useLocationContext();

    // We can assume global availability for now as per instructions or keep the isNepal check if desired, 
    // but the renovation implies a fuller shop. I'll keep it simple.

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Races', path: '/races' },
        { name: 'Club', path: '/club' },
        { name: 'Services', path: '/services' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Shop', path: '/shop' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <>
            <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/10 bg-secondary/80 backdrop-blur-md">
                <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                    <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <span className="self-center text-2xl font-bold whitespace-nowrap text-white">NUGO</span>
                    </Link>
                    <div className="flex md:order-2 space-x-3 md:space-x-4 rtl:space-x-reverse items-center">
                        {/* Country Selector */}
                        <div className="relative group py-2">
                            <button className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition-colors">
                                <Globe size={16} />
                                <span className="hidden sm:inline">{country}</span>
                            </button>
                            {/* Dropdown with bridge for hover stability */}
                            <div className="absolute right-0 top-full pt-2 w-32 hidden group-hover:block z-50">
                                <div className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden">
                                    {['Global', 'Nepal', 'Hong Kong', 'USA', 'UK', 'India'].map((c) => (
                                        <button
                                            key={c}
                                            onClick={() => setCountry(c)}
                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-700 transition-colors ${country === c ? 'text-primary font-bold' : 'text-gray-300'}`}
                                        >
                                            {c}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Cart - Only visible in Nepal */}
                        {country === 'Nepal' && (
                            <button
                                onClick={toggleCart}
                                className={`text-white hover:text-primary transition-colors relative p-2 ${isActive('/shop') ? 'text-primary' : ''}`}
                            >
                                <ShoppingBag size={22} />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-secondary">
                                        {cartCount}
                                    </span>
                                )}
                            </button>
                        )}

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                    <div className={cn("items-center justify-between w-full md:flex md:w-auto md:order-1", isOpen ? "block" : "hidden")}>
                        <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-700 rounded-lg bg-gray-800 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent">
                            {navLinks.map((link) => {
                                // Hide Shop link if not in Nepal
                                if (link.name === 'Shop' && country !== 'Nepal') return null;

                                return (
                                    <li key={link.name}>
                                        <Link
                                            to={link.path}
                                            className={cn(
                                                "block py-2 px-3 rounded md:p-0 transition-colors text-sm uppercase tracking-wide",
                                                isActive(link.path)
                                                    ? "text-white bg-primary md:bg-transparent md:text-primary font-bold"
                                                    : "text-gray-300 hover:bg-gray-700 md:hover:bg-transparent md:hover:text-primary"
                                            )}
                                            aria-current={isActive(link.path) ? "page" : undefined}
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </nav>
            <CartDrawer />
        </>
    );
}
