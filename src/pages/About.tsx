import { Trophy, Heart, Globe } from 'lucide-react';

export default function About() {
    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Hero */}
            <div className="py-20 px-4 text-center pt-32">
                <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-wider">Our Story</h1>
                <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                    From the foothills of Kathmandu to the world stage. We are runners, engineers, and dreamers dedicated to elevating the sport in Nepal.
                </p>
            </div>

            {/* Mission */}
            <div className="container mx-auto px-4 grid grid-cols-1 md://grid-cols-2 gap-12 items-center mb-20">
                <div className="relative">
                    <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop" alt="Team" className="rounded-2xl shadow-2xl" />
                    <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-xl shadow-lg hidden md:block">
                        <p className="text-3xl font-bold">10+</p>
                        <p className="text-sm">Years of Experience</p>
                    </div>
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold">Driven by Passion</h2>
                    <p className="text-gray-400 leading-relaxed">
                        RaceTimingNepal (NUGO) was founded with a simple mission: to bring world-class race management technology to the Himalayas. We believe that every athlete deserves precision timing and every organizer deserves a seamless event experience.
                    </p>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-bold text-xl mb-2 flex items-center gap-2"><Trophy className="text-primary" /> Excellence</h3>
                            <p className="text-sm text-gray-500">We don't settle for average. We strive for gold.</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-xl mb-2 flex items-center gap-2"><Heart className="text-primary" /> Community</h3>
                            <p className="text-sm text-gray-500">Building a family of runners and supporters.</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-xl mb-2 flex items-center gap-2"><Globe className="text-primary" /> Global</h3>
                            <p className="text-sm text-gray-500">Connecting Nepal to the international scene.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team */}
            <div className="bg-gray-800 py-20 px-4">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Meet the Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { name: 'Aarav Sharma', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop' },
                            { name: 'Sarah Thapa', role: 'Head of Operations', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop' },
                            { name: 'Raj Kumar', role: 'Lead Technician', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1976&auto=format&fit=crop' },
                            { name: 'Priya Singh', role: 'Community Manager', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop' },
                        ].map((member, i) => (
                            <div key={i} className="text-center group">
                                <div className="relative mb-4 overflow-hidden rounded-full w-48 h-48 mx-auto border-4 border-gray-700 group-hover:border-primary transition-colors">
                                    <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                                <p className="text-primary text-sm">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
