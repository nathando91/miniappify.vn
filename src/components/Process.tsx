'use client';

import { motion } from 'motion/react';
import { MessageSquare, PenTool, Code2, Rocket, Headphones } from 'lucide-react';

const steps = [
    {
        icon: MessageSquare,
        step: '01',
        title: 'Tư vấn & Phân tích',
        description:
            'Lắng nghe yêu cầu, phân tích nghiệp vụ, đánh giá tính khả thi và đề xuất giải pháp tối ưu cho dự án.',
    },
    {
        icon: PenTool,
        step: '02',
        title: 'Thiết kế UI/UX',
        description:
            'Wireframe, prototype và thiết kế giao diện chi tiết. Review và điều chỉnh cho đến khi khách hàng hài lòng.',
    },
    {
        icon: Code2,
        step: '03',
        title: 'Phát triển & Coding',
        description:
            'Lập trình theo tiêu chuẩn quốc tế, code sạch, bảo mật cao. Cập nhật tiến độ thường xuyên.',
    },
    {
        icon: Rocket,
        step: '04',
        title: 'Testing & Triển khai',
        description:
            'Kiểm thử toàn diện trên nhiều thiết bị, fix bugs, tối ưu hiệu suất và triển khai lên production.',
    },
    {
        icon: Headphones,
        step: '05',
        title: 'Bảo trì & Hỗ trợ',
        description:
            'Hỗ trợ kỹ thuật 24/7, bảo trì định kỳ, cập nhật tính năng mới theo yêu cầu phát sinh.',
    },
];

export function Process() {
    return (
        <section
            id="process"
            className="relative py-32 overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #030818 0%, #060d20 50%, #030818 100%)',
            }}
        >
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-block text-cyan-400 text-sm tracking-widest uppercase mb-4"
                    >
                        Quy trình
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl text-white mb-6"
                    >
                        Quy trình làm việc{' '}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            chuyên nghiệp
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        5 bước đơn giản để biến ý tưởng của bạn thành sản phẩm thực tế
                    </motion.p>
                </div>

                {/* Steps */}
                <div className="relative">
                    {/* Connection line - desktop */}
                    <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <motion.div
                                    key={step.step}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 }}
                                    className="text-center group"
                                >
                                    {/* Icon circle */}
                                    <div className="relative mx-auto mb-6">
                                        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/[0.08] flex items-center justify-center group-hover:border-cyan-500/30 transition-colors duration-500">
                                            <Icon size={28} className="text-cyan-400" strokeWidth={1.5} />
                                        </div>
                                        <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs">
                                            {step.step}
                                        </div>
                                    </div>

                                    <h3 className="text-white text-lg mb-3">{step.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed max-w-[240px] mx-auto">
                                        {step.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
