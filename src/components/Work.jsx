import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Hand, MousePointer2, Smartphone, MoveHorizontal, ChevronRight, Settings2, X, ExternalLink } from 'lucide-react';

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation, Keyboard, Mousewheel, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import FolderReveal from './FolderReveal';

// --- Data Configuration ---
const projects = [
    // --- Long Form (Horizontal) ---
    {
        id: "LF1",
        title: "Cinematic Travel",
        category: "Long Form",
        type: "youtube",
        source: "LXb3EKWsInQ", // YouTube ID
        duration: "05:12"
    },
    {
        id: "LF2",
        title: "Direct MP4 Demo",
        category: "Long Form",
        type: "video",
        source: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.480p.vp9.webm", // Reliable public domain video for testing
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
        duration: "10:00"
    },
    {
        id: "LF3",
        title: "Brand Story",
        category: "Long Form",
        type: "youtube",
        source: "7wtfhZwyrcc",
        duration: "03:30"
    },
    {
        id: "LF4",
        title: "Music Video",
        category: "Long Form",
        type: "youtube",
        source: "OPf0YbXqDm0",
        duration: "04:30"
    },

    // --- Short Form (Vertical) ---
    // For Shorts, we want them to loop/autoplay in the card.
    {
        id: "SF1",
        title: "Youtube Short",
        category: "Short Form",
        type: "youtube",
        source: "WJzSBLCaKf8",
        duration: "0:59"
    },
    {
        id: "SF2",
        title: "Direct Vertical",
        category: "Short Form",
        type: "video",
        source: "https://cdn.coverr.co/videos/coverr-walking-in-a-city-at-night-4435/1080p.mp4",
        thumbnail: "https://images.unsplash.com/photo-1529139574466-a302d2d399a4?q=80&w=1000&auto=format&fit=crop",
        duration: "0:30"
    },
    {
        id: "SF3",
        title: "Food Porn",
        category: "Short Form",
        type: "youtube",
        source: "G0H5xXqJbkw",
        duration: "0:45"
    },
    {
        id: "SF4",
        title: "Car Cinematic",
        category: "Short Form",
        type: "youtube",
        source: "S2v1s_pE8qM",
        duration: "0:15"
    },
    {
        id: "SF5",
        title: "Nature Loop",
        category: "Short Form",
        type: "youtube",
        source: "91L9W33lJ9Y",
        duration: "0:25"
    }
];

// Helper to get thumbnail
const getThumbnail = (item) => {
    if (item.type === 'youtube') {
        return `https://img.youtube.com/vi/${item.source}/maxresdefault.jpg`;
    }
    return item.thumbnail || "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1000&auto=format&fit=crop";
};

// --- Video Preview Component (Autoplay Muted) ---
const VideoPreview = ({ item, isPlaying }) => {
    // If invalid type, fallback to image
    if (!item.source && !item.thumbnail) return null;

    if (!isPlaying) {
        return <img src={getThumbnail(item)} alt={item.title} className="w-full h-full object-cover" />;
    }

    if (item.type === 'youtube') {
        // Embed YouTube with detailed params for background/card auto-play
        // playsinline=1 is CRITICAL for iOS and some mobile behaviors
        return (
            <div className="w-full h-full relative bg-black">
                <div className="absolute inset-0 z-10 bg-transparent" /> {/* Overlay to capture clicks for parent card */}
                <iframe
                    src={`https://www.youtube.com/embed/${item.source}?autoplay=1&mute=1&controls=0&loop=1&playlist=${item.source}&playsinline=1&modestbranding=1&showinfo=0&rel=0&iv_load_policy=3&disablekb=1&fs=0`}
                    title={item.title}
                    className="w-full h-full object-cover pointer-events-none"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    style={{ pointerEvents: 'none' }} // Double insurance
                ></iframe>
            </div>
        );
    }

    if (item.type === 'video') {
        return (
            <div className="w-full h-full relative bg-black">
                <video
                    src={item.source}
                    poster={item.thumbnail}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted={true} // Explicit true for React to set the property
                    loop
                    playsInline
                />
            </div>
        );
    }

    return <img src={getThumbnail(item)} alt={item.title} className="w-full h-full object-cover" />;
};

// --- Universal Video Modal (YouTube + Direct Video) ---
const VideoModal = ({ video, onClose }) => {
    if (!video) return null;

    const isVertical = video.category === 'Short Form';

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl animate-fade-in p-4" onClick={onClose}>
            <button
                onClick={onClose}
                className="absolute top-6 right-6 z-50 p-3 bg-white/5 hover:bg-white/20 rounded-full text-white transition-all border border-white/10 hover:scale-110"
            >
                <X size={24} />
            </button>

            <div
                className={`relative overflow-hidden bg-black/50 rounded-2xl shadow-2xl border border-white/10 ${isVertical
                    ? 'h-[85vh] aspect-[9/16]'
                    : 'w-full max-w-5xl aspect-video'
                    }`}
                onClick={e => e.stopPropagation()}
            >
                {video.type === 'youtube' ? (
                    <iframe
                        src={`https://www.youtube.com/embed/${video.source}?autoplay=1&rel=0&modestbranding=1`}
                        title={video.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                ) : (
                    <video
                        src={video.source}
                        className="w-full h-full object-contain"
                        controls
                        autoPlay
                        playsInline
                    />
                )}
            </div>
        </div>
    );
};

// --- Swiper 3D Carousel ---
const ShortFormCarousel = ({ items, onPlay }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="w-full py-12 relative group">
            <style>{`
                .swiper-pagination-bullet {
                    background: white;
                    opacity: 0.3;
                }
                .swiper-pagination-bullet-active {
                    opacity: 1;
                    background: #60a5fa; /* Blue-400 */
                }
                .swiper-slide {
                    transition: all 0.3s ease;
                }
                .swiper-3d .swiper-slide-shadow-left,
                .swiper-3d .swiper-slide-shadow-right {
                    background-image: none !important; /* Remove default shadow for cleaner look */
                }
            `}</style>

            <Swiper
                effect={'coverflow'}
                allowTouchMove={false} // Disable swipe/drag
                centeredSlides={true}
                slidesPerView={'auto'}
                initialSlide={Math.floor(items.length / 2)}
                coverflowEffect={{
                    rotate: 15, // Reduced rotation for flatter, closer look
                    stretch: 0,
                    depth: 0, // Brought all the way forward (was 100)
                    scale: 0.9, // Slight scaling to differentiate center
                    modifier: 1,
                    slideShadows: false,
                }}
                pagination={{ clickable: true }}
                navigation={{
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                }}
                keyboard={{ enabled: true }}
                mousewheel={{ enabled: true }}
                modules={[EffectCoverflow, Pagination, Navigation, Keyboard, Mousewheel]}
                className="w-full max-w-6xl !pb-12"
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                loop={true}
            >
                {items.map((item, index) => (
                    <SwiperSlide
                        key={`${item.id}-${index}`}
                        className="!w-[200px] !h-[350px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-gray-900 group-hover/slide:border-blue-500/50 transition-all duration-300"
                    >
                        {({ isActive }) => (
                            <div
                                className="w-full h-full relative cursor-pointer"
                                onClick={() => isActive && onPlay(item)}
                            >
                                <VideoPreview item={item} isPlaying={isActive} />

                                {/* Overlay Gradient & Text */}
                                <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                                    <h3 className={`text-xl font-bold text-white mb-1 transform transition-transform duration-300 ${isActive ? 'translate-y-0' : 'translate-y-4'}`}>
                                        {item.title}
                                    </h3>
                                    <div className={`flex items-center gap-2 text-blue-300 text-xs font-mono uppercase tracking-wider transform transition-transform duration-300 delay-75 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                                        <Play size={12} className="fill-current" />
                                        <span>Click to Expand</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom Navigation Arrows */}
            <div className="flex justify-center gap-4 mt-4 relative z-10 pointer-events-none">
                <div className="swiper-button-prev !static !w-12 !h-12 !mt-0 !bg-white/5 !text-white !rounded-full !after:text-lg hover:!bg-blue-500 hover:!scale-110 transition-all cursor-pointer pointer-events-auto backdrop-blur-sm border border-white/10 flex items-center justify-center shadow-lg hover:shadow-blue-500/20"></div>
                <div className="swiper-button-next !static !w-12 !h-12 !mt-0 !bg-white/5 !text-white !rounded-full !after:text-lg hover:!bg-blue-500 hover:!scale-110 transition-all cursor-pointer pointer-events-auto backdrop-blur-sm border border-white/10 flex items-center justify-center shadow-lg hover:shadow-blue-500/20"></div>
            </div>

            <div className="flex justify-center gap-8 text-xs font-medium text-gray-500 mt-8 uppercase tracking-widest">
                <span className="flex items-center gap-2"><MousePointer2 size={16} className="text-purple-500" /> Tap Center to Play</span>
            </div>
        </div>
    );
};


// --- Long Form Carousel ---
const Carousel3D = ({ items, onPlay }) => {
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef(null);
    const ITEM_WIDTH = 300;
    const ROTATION_SPEED = 20;
    const ITEM_HEIGHT = 200;

    const displayItems = [...items];
    while (displayItems.length < 6) {
        displayItems.push({
            ...displayItems[displayItems.length % items.length],
            id: `clone-${displayItems.length}`
        });
    }

    const count = displayItems.length;
    const theta = 360 / count;
    const radius = Math.round((ITEM_WIDTH / 2) / Math.tan(Math.PI / count));

    return (
        <div className="w-full h-[400px] flex items-center justify-center overflow-hidden perspective-1000 relative my-10" ref={containerRef}>
            <div
                className="preserve-3d relative w-[300px] h-[200px]"
                style={{
                    animation: `spin ${ROTATION_SPEED}s infinite linear`,
                    animationPlayState: isHovered ? 'paused' : 'running'
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {displayItems.map((item, index) => (
                    <div
                        key={item.id + index}
                        onClick={() => onPlay(item)}
                        className="absolute inset-0 rounded-xl overflow-hidden border-2 border-white/10 bg-gray-900/90 backdrop-blur-sm group cursor-pointer shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                        style={{
                            transform: `rotateY(${index * theta}deg) translateZ(${radius + 100}px)`,
                            width: `${ITEM_WIDTH}px`,
                            height: `${ITEM_HEIGHT}px`,
                            backfaceVisibility: 'visible'
                        }}
                    >
                        <img
                            src={getThumbnail(item)}
                            alt={item.title}
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                        />
                        <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                            <div className="w-12 h-12 bg-red-600/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:bg-red-600 transition-colors">
                                <Play className="text-white w-6 h-6 fill-white ml-1" />
                            </div>
                        </div>

                        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/80 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                            <p className="text-white text-sm font-bold truncate">{item.title}</p>
                            <p className="text-gray-400 text-xs flex items-center gap-1 mt-1">
                                <Play size={10} /> {item.duration}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default function Work() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [activeVideo, setActiveVideo] = useState(null);

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <section id="work" className="py-20 relative min-h-screen overflow-hidden">
            {/* Modal */}
            {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}

            {/* Background Texture - Enhanced */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between mb-16">
                    <div className="text-center md:text-left">
                        <h2 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-4 text-glow">
                            Portfolio & Case Studies
                        </h2>
                        <p className="text-gray-400 text-lg max-w-md">Where strategy meets creativity. See how we've helped channels grow and brands convert.</p>
                    </div>

                    <div className="glass-panel p-1.5 rounded-full flex gap-1 mt-8 md:mt-0">
                        {['All', 'Long Form', 'Short Form'].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative overflow-hidden
                    ${activeFilter === filter
                                        ? 'text-white shadow-lg'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                            >
                                {activeFilter === filter && (
                                    <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full -z-10 animate-fade-in" />
                                )}
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {activeFilter === 'Long Form' ? (
                    <div className="w-full animate-fade-in-up">
                        <div className="text-center mb-8 px-6 py-3 bg-blue-500/10 border border-blue-500/20 rounded-full inline-flex items-center gap-2 mx-auto backdrop-blur-sm">
                            <MousePointer2 size={16} className="text-blue-400" />
                            <span className="text-blue-200 text-sm font-medium">Interactive 3D Showcase</span>
                        </div>
                        <Carousel3D items={filteredProjects} onPlay={setActiveVideo} />
                    </div>
                ) : activeFilter === 'Short Form' ? (
                    <div className="w-full animate-fade-in-up relative">
                        <ShortFormCarousel items={filteredProjects} onPlay={setActiveVideo} />
                    </div>
                ) : (
                    <FolderReveal items={projects} onPlay={setActiveVideo} />
                )}
            </div>
        </section>
    );
}
