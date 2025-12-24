import React, { useState } from 'react';
import { Play } from 'lucide-react';

const FolderReveal = ({ items, onPlay }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Premium spring ease: slightly overshoots and settles
    const springEase = "cubic-bezier(0.34, 1.56, 0.64, 1)";

    // We only take the top 5 items for the stack to keep it performant and clean
    const stackItems = items.slice(0, 5);

    return (
        <div className="w-full py-24 flex flex-col items-center justify-center min-h-[600px] perspective-[2000px] select-none">

            {/* Folder Container */}
            <div
                className="relative w-[300px] md:w-[320px] h-[220px] cursor-pointer group z-10"
                onClick={() => setIsOpen(!isOpen)}
            >
                {/* 1. Folder Back Plate (Static base) */}
                <div className="absolute inset-0 bg-[#1a1a1a] rounded-xl border border-white/5 shadow-2xl transform-style-3d translate-z-[-1px] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                    {/* Tab */}
                    <div className="absolute -top-3 left-0 w-1/3 h-4 bg-[#1a1a1a] rounded-t-lg border-t border-l border-r border-white/5" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <p className="text-white/20 font-bold text-4xl tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                            {isOpen ? 'Select' : 'Open'}
                        </p>
                    </div>
                </div>

                {/* 2. Items Stack (The videos inside) */}
                <div className="absolute inset-x-4 bottom-4 h-[180px] z-20 transform-style-3d">
                    {stackItems.map((item, index) => {
                        // Calculate positions for the "Fan" effect
                        // We stagger them out in an arc when open

                        // Center index is 2 (if 5 items)
                        const center = (stackItems.length - 1) / 2;
                        const dist = index - center;

                        // Open State calculations
                        const rotate = dist * 15; // -30, -15, 0, 15, 30
                        const x = dist * 140;     // Spread out horizontally
                        const y = Math.abs(dist) * 20 - 150; // Arc shape (sides lower, center higher) - POP UP

                        return (
                            <div
                                key={item.id}
                                onClick={(e) => {
                                    if (isOpen) {
                                        e.stopPropagation();
                                        onPlay(item);
                                    }
                                }}
                                className="absolute inset-0 bg-gray-900 border border-white/10 rounded-lg shadow-xl overflow-hidden origin-bottom transition-all duration-700"
                                style={{
                                    transitionTimingFunction: springEase,
                                    transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                                    transform: isOpen
                                        ? `translateX(${x}px) translateY(${y}px) rotate(${rotate}deg) scale(1.1)`
                                        : `translateX(${index * 2}px) translateY(${index * -2}px) rotate(0deg) scale(1)`,
                                    zIndex: isOpen ? 10 : index,
                                    opacity: isOpen ? 1 : (1 - index * 0.1) // Dim back items when closed
                                }}
                            >
                                <img
                                    src={item.type === 'youtube'
                                        ? `https://img.youtube.com/vi/${item.source}/mqdefault.jpg`
                                        : item.thumbnail
                                    }
                                    alt={item.title}
                                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                                />
                                {isOpen && (
                                    <div className="absolute inset-0 md:bg-black/40 flex flex-col items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                                        <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-2">
                                            <Play size={16} className="fill-white text-white" />
                                        </div>
                                        <span className="text-white text-xs font-bold px-2 text-center drop-shadow-md hidden md:block">{item.title}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* 3. Folder Front Cover (The flap that opens) */}
                <div
                    className="absolute inset-0 bg-gradient-to-br from-[#222] to-[#111] rounded-xl border-t border-white/10 border-b border-black shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-30 origin-bottom transition-all duration-700 transform-style-3d bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-blend-overlay"
                    style={{
                        transitionTimingFunction: springEase,
                        transform: isOpen ? 'rotateX(-120deg) translateY(20px) scale(0.95)' : 'rotateX(0deg)',
                        opacity: isOpen ? 0.4 : 1
                    }}
                >
                    {/* Front detail */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-1 bg-white/10 rounded-full" />
                    <div className="absolute bottom-6 left-6">
                        <p className="text-white/40 text-xs font-mono tracking-widest uppercase">My Work</p>
                        <p className="text-white/80 font-bold text-lg mt-1">{items.length} Projects</p>
                    </div>
                </div>

            </div>

            {/* Instruction / Trigger Text */}
            <div className={`mt-32 text-center transition-opacity duration-500 ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
                <p className="text-gray-500 text-sm font-light tracking-widest animate-pulse">CLICK FOLDER TO EXPLORE</p>
            </div>

            {/* Backdrop for click-away to close (optional, but good UX) */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-0 bg-transparent"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </div>
    );
};

export default FolderReveal;
