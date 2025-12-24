import React from 'react';

const tools = [
    { name: 'Premiere Pro', short: 'Pr', color: 'text-[#9999FF] border-[#9999FF]' },
    { name: 'After Effects', short: 'Ae', color: 'text-[#9999FF] border-[#9999FF]' },
    { name: 'Photoshop', short: 'Ps', color: 'text-[#31A8FF] border-[#31A8FF]' },
    { name: 'DaVinci Resolve', short: 'Dv', color: 'text-[#FF4A4A] border-[#FF4A4A]' }, // Added based on context of professional editing
    { name: 'CapCut', short: 'Cc', color: 'text-white border-white' }
];

export default function Toolstack() {
    return (
        <section className="py-10 border-y border-white/5 bg-black/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center text-gray-400 text-sm mb-8 uppercase tracking-widest">Powering Your Content With Industry Standard Tools</p>
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70 hover:opacity-100 transition-opacity duration-300">
                    {tools.map((tool) => (
                        <div key={tool.name} className="flex flex-col items-center group">
                            <div className={`w-12 h-12 md:w-16 md:h-16 border-2 ${tool.color} rounded-lg flex items-center justify-center text-xl md:text-2xl font-bold mb-2 transition-transform duration-300 group-hover:scale-110 shadow-[0_0_15px_rgba(0,0,0,0.5)] bg-[#00005b]`}>
                                <span className={tool.color.split(' ')[0]}>{tool.short}</span>
                            </div>
                            <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors">{tool.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
