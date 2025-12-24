import React from 'react';
import { UploadCloud, Scissors, MessageSquare, CheckCircle } from 'lucide-react';

const steps = [
    {
        icon: <UploadCloud className="w-6 h-6" />,
        title: "1. Send Footage",
        desc: "Upload your raw files to our secure cloud drive."
    },
    {
        icon: <Scissors className="w-6 h-6" />,
        title: "2. Strategic Editing",
        desc: "We cut, pace, and polish using industry-leading retention strategies."
    },
    {
        icon: <MessageSquare className="w-6 h-6" />,
        title: "3. Collaborative Polish",
        desc: "Unlimited revisions until it's exactly what you envisioned."
    },
    {
        icon: <CheckCircle className="w-6 h-6" />,
        title: "4. Final Delivery",
        desc: "Get your polished video ready for upload."
    }
];

export default function Process() {
    return (
        <section id="process" className="py-20 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">How It Works</h2>
                    <p className="text-gray-400">Simple, streamlined, stress-free.</p>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0 -translate-y-1/2 z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center text-center group">
                                <div className="w-16 h-16 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-6 group-hover:border-blue-500 transition-colors duration-300 shadow-lg relative bg-black">
                                    <div className="text-gray-300 group-hover:text-blue-400 transition-colors">
                                        {step.icon}
                                    </div>
                                    {/* Mobile connector line fallback - hidden here as desktop has horizontal line */}
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-sm text-gray-400 max-w-xs">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
