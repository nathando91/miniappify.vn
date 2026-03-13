'use client';

import { motion } from 'motion/react';
import {
    Globe,
    Smartphone,
    ShoppingCart,
    BarChart3,
    Code,
    Palette,
    ArrowUpRight,
} from 'lucide-react';

const services = [
    {
        icon: Globe,
        title: 'Thiết kế Website',
        description:
            'Website doanh nghiệp, landing page, thương mại điện tử với giao diện hiện đại, tối ưu SEO & tốc độ tải trang.',
        features: ['Responsive Design', 'SEO Friendly', 'CMS tích hợp'],
        gradient: 'from-cyan-500/20 to-blue-500/20',
        iconColor: 'text-cyan-400',
        borderColor: 'hover:border-cyan-500/30',
    },
    {
        icon: Smartphone,
        title: 'Ứng dụng Mobile',
        description:
            'Phát triển ứng dụng iOS & Android native hoặc cross-platform với hiệu suất cao, UX mượt mà.',
        features: ['iOS & Android', 'Cross-platform', 'Push Notification'],
        gradient: 'from-green-500/20 to-emerald-500/20',
        iconColor: 'text-green-400',
        borderColor: 'hover:border-green-500/30',
    },
    {
        icon: ShoppingCart,
        title: 'Mini Apps Bán Hàng',
        description:
            'Giải pháp mini app tích hợp Zalo, Facebook, TikTok giúp tăng doanh số và quản lý đa kênh.',
        features: ['Zalo Mini App', 'Facebook Shop', 'Thanh toán online'],
        gradient: 'from-purple-500/20 to-violet-500/20',
        iconColor: 'text-purple-400',
        borderColor: 'hover:border-purple-500/30',
    },
    {
        icon: BarChart3,
        title: 'Chuyển Đổi Số',
        description:
            'Tư vấn chiến lược và triển khai giải pháp chuyển đổi số toàn diện, tối ưu vận hành doanh nghiệp.',
        features: ['Tư vấn chiến lược', 'Tự động hóa', 'Analytics & BI'],
        gradient: 'from-orange-500/20 to-amber-500/20',
        iconColor: 'text-orange-400',
        borderColor: 'hover:border-orange-500/30',
    },
    {
        icon: Code,
        title: 'Phần Mềm Quản Lý',
        description:
            'Phát triển phần mềm ERP, CRM, HRM theo yêu cầu riêng, tích hợp API và hệ thống có sẵn.',
        features: ['ERP/CRM/HRM', 'API Integration', 'Cloud Based'],
        gradient: 'from-red-500/20 to-rose-500/20',
        iconColor: 'text-red-400',
        borderColor: 'hover:border-red-500/30',
    },
    {
        icon: Palette,
        title: 'UI/UX Design',
        description:
            'Thiết kế giao diện thẩm mỹ, trải nghiệm người dùng tối ưu, prototyping & user testing chuyên sâu.',
        features: ['Design System', 'Prototyping', 'User Testing'],
        gradient: 'from-pink-500/20 to-fuchsia-500/20',
        iconColor: 'text-pink-400',
        borderColor: 'hover:border-pink-500/30',
    },
];

export function Services() {
    return (
        <section
            id="services"
            className="relative py-32 overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #030818 0%, #0a1230 50%, #030818 100%)',
            }}
        >
            {/* Background decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[200px]" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-block text-cyan-400 text-sm tracking-widest uppercase mb-4"
                    >
                        Dịch vụ
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl text-white mb-6"
                    >
                        Giải pháp công nghệ{' '}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            toàn diện
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        Từ ý tưởng đến sản phẩm hoàn chỉnh, chúng tôi cung cấp đầy đủ các dịch vụ
                        công nghệ giúp doanh nghiệp bạn phát triển vượt bậc
                    </motion.p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`group relative bg-white/[0.02] border border-white/[0.06] rounded-2xl p-8 hover:bg-white/[0.05] transition-all duration-500 ${service.borderColor}`}
                            >
                                {/* Hover gradient */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
                                />

                                <div className="relative z-10">
                                    <div className={`${service.iconColor} mb-6`}>
                                        <Icon size={36} strokeWidth={1.5} />
                                    </div>

                                    <h3 className="text-xl text-white mb-3 flex items-center gap-2">
                                        {service.title}
                                        <ArrowUpRight
                                            size={16}
                                            className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400"
                                        />
                                    </h3>

                                    <p className="text-gray-400 mb-6 leading-relaxed text-[15px]">
                                        {service.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {service.features.map((feature) => (
                                            <span
                                                key={feature}
                                                className="text-xs text-gray-500 bg-white/5 border border-white/5 px-3 py-1 rounded-full"
                                            >
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
