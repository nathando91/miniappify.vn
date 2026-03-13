'use client';

import { motion } from 'motion/react';

const technologies = [
    { name: 'React', category: 'Frontend' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },
    { name: 'React Native', category: 'Mobile' },
    { name: 'Flutter', category: 'Mobile' },
    { name: 'Swift', category: 'Mobile' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Python', category: 'Backend' },
    { name: 'Java', category: 'Backend' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'Redis', category: 'Database' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Figma', category: 'Design' },
    { name: 'TypeScript', category: 'Language' },
];

const categoryColors: Record<string, string> = {
    Frontend: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5',
    Mobile: 'text-green-400 border-green-500/20 bg-green-500/5',
    Backend: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
    Database: 'text-purple-400 border-purple-500/20 bg-purple-500/5',
    Cloud: 'text-orange-400 border-orange-500/20 bg-orange-500/5',
    DevOps: 'text-red-400 border-red-500/20 bg-red-500/5',
    Design: 'text-pink-400 border-pink-500/20 bg-pink-500/5',
    Language: 'text-yellow-400 border-yellow-500/20 bg-yellow-500/5',
};

export function TechStack() {
    return (
        <section
            className="relative py-32 overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #030818 0%, #060d20 50%, #030818 100%)',
            }}
        >
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-block text-cyan-400 text-sm tracking-widest uppercase mb-4"
                    >
                        Công nghệ
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl text-white mb-6"
                    >
                        Nền tảng công nghệ{' '}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            tiên tiến
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        Sử dụng các công nghệ mới nhất và phổ biến nhất để đảm bảo sản phẩm luôn hiện đại, bảo mật và hiệu suất cao
                    </motion.p>
                </div>

                {/* Tech grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {technologies.map((tech, index) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.05, y: -4 }}
                            className={`relative group p-5 rounded-xl border ${categoryColors[tech.category]} backdrop-blur-sm text-center transition-all duration-300 cursor-default`}
                        >
                            <div className="text-lg text-white mb-1">{tech.name}</div>
                            <div className="text-xs opacity-60">{tech.category}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
