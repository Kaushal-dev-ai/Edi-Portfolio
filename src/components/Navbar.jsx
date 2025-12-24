import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'py-2 px-4' : 'py-0'}`}>
            <div className={`max-w-7xl mx-auto transition-all duration-500 rounded-2xl ${
                isScrolled ? 'glass-panel mt-4 px-6' : 'bg-transparent px-4 sm:px-6 lg:px-8'
            }`}>
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent transform hover:scale-105 transition-transform cursor-default select-none text-glow">
                            Editor<span className="text-white drop-shadow-md">Portfolio</span>
                        </span>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {['Work', 'Benefits', 'Process', 'Testimonials', 'Contact'].map((item) => (
                                <a key={item} href={`#${item.toLowerCase()}`} className="relative group px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                                    {item}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white p-2 hover:bg-white/10 rounded-lg transition-colors">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="absolute top-24 left-4 right-4 glass-panel rounded-2xl md:hidden overflow-hidden animate-fade-in-up">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {['Work', 'Benefits', 'Process', 'Testimonials', 'Contact'].map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`}
                                onClick={() => setIsOpen(false)}
                                className="text-gray-300 hover:text-white hover:bg-white/10 block px-3 py-3 rounded-xl text-base font-medium transition-all">
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
