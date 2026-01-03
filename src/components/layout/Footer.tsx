import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-secondary border-t border-white/10 mt-auto">
            <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
                <div className="md:flex md:justify-between">
                    <div className="mb-6 md:mb-0">
                        <Link to="/" className="flex items-center">
                            <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">NUGO</span>
                        </Link>
                        <p className="mt-2 text-gray-400 max-w-sm text-sm">
                            Elevating the trail and racing experience with world-class timing and community support.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-white uppercase">Company</h2>
                            <ul className="text-gray-400 font-medium">
                                <li className="mb-4">
                                    <Link to="/about" className="hover:underline hover:text-primary">About Us</Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/contact" className="hover:underline hover:text-primary">Contact</Link>
                                </li>
                                <li>
                                    <Link to="/services" className="hover:underline hover:text-primary">Services</Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-white uppercase">Community</h2>
                            <ul className="text-gray-400 font-medium">
                                <li className="mb-4">
                                    <Link to="/club" className="hover:underline hover:text-primary">Join Club</Link>
                                </li>
                                <li>
                                    <Link to="/gallery" className="hover:underline hover:text-primary">Gallery</Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-white uppercase">Contact</h2>
                            <ul className="text-gray-400 font-medium space-y-2">
                                <li className="flex items-center gap-2">
                                    <Mail size={16} /> <span>[email protected]</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Phone size={16} /> <span>+977 9800000000</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <MapPin size={16} /> <span>Kathmandu, Nepal</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <hr className="my-6 border-gray-700 sm:mx-auto lg:my-8" />
                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="text-sm text-gray-400 sm:text-center">© 2026 <Link to="/" className="hover:underline">NUGO™</Link>. All Rights Reserved.
                    </span>
                    <div className="flex mt-4 sm:justify-center sm:mt-0 space-x-4">
                        <a href="#" className="text-gray-400 hover:text-white hover:bg-gray-700 p-2 rounded-full transition-all">
                            <Facebook size={20} />
                            <span className="sr-only">Facebook page</span>
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white hover:bg-gray-700 p-2 rounded-full transition-all">
                            <Instagram size={20} />
                            <span className="sr-only">Instagram page</span>
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white hover:bg-gray-700 p-2 rounded-full transition-all">
                            <Youtube size={20} />
                            <span className="sr-only">YouTube channel</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
