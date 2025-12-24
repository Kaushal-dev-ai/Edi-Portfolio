import React from 'react';
import { Zap, RefreshCw, TrendingUp, Layout } from 'lucide-react';

const benefits = [
    {
        icon: <Zap className="w-8 h-8 text-yellow-400" />,
        title: "Speed Without Sacrifice",
        description: "Get your videos back in 24-48 hours. We deliver broadcast quality at internet speed."
    },
    {
        icon: <RefreshCw className="w-8 h-8 text-blue-400" />,
        title: "Perfection Guaranteed",
        description: "We work until you are 100% satisfied. Your vision is our priority, no matter how many tweaks it takes."
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-green-400" />,
        title: "Viral-Ready Formatting",
        description: "Stay ahead of the curve. We optimize every cut, caption, and transition for maximum algorithmic reach."
    },
    {
        icon: <Layout className="w-8 h-8 text-purple-400" />,
        title: "Omnichannel Optimized",
        description: "One shoot, everywhere. We adapt your content for YouTube, TikTok, Reels, and beyond."
    }
];

export default function Benefits() {
    return (
        <section id="benefits" className="py-20 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
                        Why Work With Us?
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Elevate your content with a partner who understands the algorithm and your brand.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group">
                            <div className="mb-4 p-3 rounded-full bg-white/5 w-fit group-hover:scale-110 transition-transform duration-300">
                                {benefit.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">{benefit.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
