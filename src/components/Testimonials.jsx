import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
    {
        name: "Alex Rivera",
        role: "YouTuber (1M+ Subs)",
        quote: "Average view duration increased by 45% after working with this team. They just get the pacing perfectly. It's rare to find editors who understand YouTube psychology this well.",
        image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=2080&auto=format&fit=crop"
    },
    {
        name: "Sarah Chen",
        role: "Brand Director",
        quote: "Fastest turnaround time we've experienced without sacrificing quality. We managed to scale our ad output by 3x and saw a 20% lift in ROAS in just one month.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop"
    },
    {
        name: "Marcus J.",
        role: "Fitness Coach",
        quote: "My Reels went from 2k views to averaging 50k. The editing style is exactly what's trending right now. I've gained over 100k followers since we started collaborating.",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop"
    }
];

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);

    const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
    const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    const active = testimonials[activeIndex];

    return (
        <section id="testimonials" className="py-32 bg-[#050505] overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">

                    {/* Left: Image Stack Effect */}
                    <div className="w-full md:w-1/2 relative flex justify-center md:justify-end pr-8">
                        <div className="relative w-[280px] h-[350px] md:w-[320px] md:h-[400px]">
                            {/* Decorative Back Cards - Rotated */}
                            <div className="absolute inset-0 bg-blue-600/20 rounded-[2rem] transform -rotate-6 translate-x-[-10px] translate-y-[10px]" />
                            <div className="absolute inset-0 bg-purple-600/20 rounded-[2rem] transform -rotate-3 translate-x-[-5px] translate-y-[5px]" />

                            {/* Main Image Card */}
                            <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-2xl border border-white/5 bg-[#111]">
                                <img
                                    key={active.image} // Key forces fade on change
                                    src={active.image}
                                    alt={active.name}
                                    className="w-full h-full object-cover animate-fade-in"
                                />
                            </div>

                            {/* Floating "Verified" Badge or similar element */}
                            <div className="absolute -bottom-6 -right-6 bg-[#1a1a1a] p-4 rounded-2xl shadow-xl border border-white/10 flex items-center gap-2">
                                <div className="flex text-yellow-400">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} className="fill-current" />)}
                                </div>
                                <span className="text-white text-xs font-bold">5.0 Rating</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="w-full md:w-1/2 flex flex-col justify-center text-left">

                        {/* Wrapper for smooth content transition */}
                        <div key={activeIndex} className="animate-fade-in-up">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{active.name}</h2>
                            <p className="text-blue-400 text-lg mb-8">{active.role}</p>

                            <p className="text-gray-300 text-xl md:text-2xl font-light leading-relaxed mb-12">
                                "{active.quote}"
                            </p>
                        </div>

                        {/* Controls */}
                        <div className="flex gap-4">
                            <button
                                onClick={prev}
                                className="w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black flex items-center justify-center transition-all duration-300 group"
                            >
                                <ChevronLeft size={20} className="group-hover:scale-110 transition-transform" />
                            </button>
                            <button
                                onClick={next}
                                className="w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black flex items-center justify-center transition-all duration-300 group"
                            >
                                <ChevronRight size={20} className="group-hover:scale-110 transition-transform" />
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
