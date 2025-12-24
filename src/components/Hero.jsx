import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/20 via-transparent to-purple-900/20 opacity-50" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574717432729-260680c11f6d?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
                {/* Animated Orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-[100px] animate-pulse delay-1000" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 animate-fade-in-up">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                    <span className="text-sm text-gray-300">Available for new projects</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight animate-fade-in-up delay-100">
                    Turn Viewers Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Superfans</span><br />
                    One Frame at a Time
                </h1>

                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200">
                    High-retention editing for creators and brands. We turn passive viewers into loyal subscribers with pacing that hooks and stories that sell.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
                    <a href="#contact" className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-white px-8 font-medium text-black transition-all duration-300 hover:bg-gray-200 hover:scale-105 btn-animate-border">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                        <span className="relative z-10 mr-2">Start Your Project</span>
                        <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                    <a href="#work" className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md border border-white/20 bg-white/5 px-8 font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 btn-animate-border">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                        <Play className="relative z-10 mr-2 h-4 w-4 fill-current" />
                        <span className="relative z-10">View Showreel</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
