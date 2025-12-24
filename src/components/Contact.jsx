import React from 'react';
import { Mail, Calendar, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Contact() {
    return (
        <footer id="contact" className="bg-black pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-64 bg-blue-600/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to scale your content?</h2>
                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                    Book a call to discuss your project or shoot me an email.
                    <span className="text-blue-400 font-semibold block mt-2">⚠️ Spot Availability: Limited openings for Q1 2026.</span>
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <a href="#" className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/50 hover:shadow-blue-400/50 relative overflow-hidden btn-animate-border">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                        <Calendar className="w-5 h-5 relative z-10" />
                        <span className="relative z-10">Book Intro Call</span>
                    </a>
                    <a href="mailto:hello@editor.com" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-bold backdrop-blur-sm transition-all duration-300 relative overflow-hidden btn-animate-border shadow-lg shadow-purple-500/30 hover:shadow-purple-400/40">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                        <Mail className="w-5 h-5 relative z-10" />
                        <span className="relative z-10">Email Me</span>
                    </a>
                </div>

                <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Editor<span className="text-white">Portfolio</span>
                        </span>
                    </div>

                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                    </div>

                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Editor Portfolio. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
