'use client';

import { motion } from 'motion/react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const words = ['Website', 'Ứng dụng', 'Mini Apps', 'Hệ thống'];

function AnimatedGrid() {
    return (
        <div className="absolute inset-0 overflow-hidden">
            {/* Gradient orbs */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px]" />

            {/* Grid pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Floating particles */}
            {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.2, 0.8, 0.2],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 4,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                    }}
                />
            ))}
        </div>
    );
}

export function Hero() {
    const [currentWord, setCurrentWord] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWord((prev) => (prev + 1) % words.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #030818 0%, #0a1628 30%, #0c1a3a 60%, #071225 100%)',
            }}
        >
            <AnimatedGrid />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                <div className="text-center max-w-5xl mx-auto">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-8 backdrop-blur-sm"
                    >
                        <Sparkles size={14} className="text-cyan-400" />
                        <span className="text-sm text-gray-300">Đối tác công nghệ hàng đầu tại Đà Nẵng</span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 tracking-tight !leading-[1.1]"
                    >
                        Gia công thiết kế
                        <br />
                        <span className="relative inline-block mt-2">
                            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                {words[currentWord]}
                            </span>
                            <motion.span
                                className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                                layoutId="underline"
                            />
                        </span>
                        <br />
                        <span className="text-gray-400">chuyên nghiệp</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
                    >
                        MiniAppify cung cấp giải pháp thiết kế website, ứng dụng mobile, mini apps bán hàng
                        và chuyển đổi số toàn diện cho doanh nghiệp tại Việt Nam.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <button
                            onClick={() => scrollTo('contact')}
                            className="group relative"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur-md opacity-70 group-hover:opacity-100 transition-opacity" />
                            <div className="relative bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-xl flex items-center gap-3 text-lg">
                                Bắt đầu dự án
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </button>
                        <button
                            onClick={() => scrollTo('services')}
                            className="flex items-center gap-3 text-gray-300 hover:text-white px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all text-lg"
                        >
                            <Play size={18} className="text-cyan-400" />
                            Xem dự án mẫu
                        </button>
                    </motion.div>

                    {/* Trust badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="mt-20 flex flex-wrap justify-center items-center gap-8 md:gap-16"
                    >
                        {[
                            { value: '5+', label: 'Dự án' },
                            { value: '5+', label: 'Khách hàng' },
                            { value: '98%', label: 'Hài lòng' },
                            { value: '24/7', label: 'Hỗ trợ' },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-2xl md:text-3xl text-white mb-1">{stat.value}</div>
                                <div className="text-sm text-gray-500">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030818] to-transparent" />
        </section>
    );
}
