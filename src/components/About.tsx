'use client';

import { motion } from 'motion/react';
import {
    Building2,
    Users,
    Award,
    TrendingUp,
    Target,
    Shield,
    Zap,
    Heart,
} from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

const stats = [
    { icon: Users, value: '5+', label: 'Khách hàng', suffix: '' },
    { icon: Award, value: '5+', label: 'Dự án hoàn thành', suffix: '' },
    { icon: TrendingUp, value: '98%', label: 'Hài lòng', suffix: '' },
    { icon: Building2, value: '1+', label: 'Năm kinh nghiệm', suffix: '' },
];

const values = [
    {
        icon: Target,
        title: 'Chất lượng hàng đầu',
        description: 'Cam kết mang đến sản phẩm chất lượng cao nhất, đáp ứng mọi tiêu chuẩn quốc tế.',
    },
    {
        icon: Zap,
        title: 'Nhanh chóng & Hiệu quả',
        description: 'Tối ưu quy trình làm việc, đảm bảo tiến độ dự án luôn đúng hẹn.',
    },
    {
        icon: Shield,
        title: 'Bảo mật tối đa',
        description: 'Áp dụng tiêu chuẩn bảo mật cao nhất cho mọi sản phẩm và dữ liệu khách hàng.',
    },
    {
        icon: Heart,
        title: 'Tận tâm phục vụ',
        description: 'Luôn lắng nghe, thấu hiểu và đồng hành cùng khách hàng trong suốt dự án.',
    },
];

export function About() {
    return (
        <section
            id="about"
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
                        Về chúng tôi
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl text-white mb-6"
                    >
                        Đối tác công nghệ{' '}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            đáng tin cậy
                        </span>
                    </motion.h2>
                </div>

                {/* Main content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    {/* Left - Image & Company Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative rounded-2xl overflow-hidden mb-8">
                            <ImageWithFallback
                                src="https://images.unsplash.com/photo-1728933102332-a4f1a281a621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzczMzMyNjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                                alt="MiniAppify Team"
                                className="w-full h-72 object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#060d20] via-transparent to-transparent" />
                        </div>

                        {/* Company card */}
                        <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                                    <Building2 size={22} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white text-lg">CÔNG TY TNHH MINIAPPIFY</h3>
                                    <p className="text-gray-500 text-sm">MiniAppify Company Limited</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                <InfoRow label="Mã số thuế" value="0402325262" />
                                <InfoRow label="Người đại diện" value="Đỗ Văn Tư" />
                                <InfoRow label="Loại hình" value="Công ty TNHH ngoài NN" />
                                <InfoRow label="Ngành nghề" value="Lập trình máy tính" />
                                <InfoRow label="Ngày thành lập" value="06/03/2026" />
                                <InfoRow
                                    label="Tình trạng"
                                    value="Đang hoạt động"
                                    valueClass="text-emerald-400"
                                />
                            </div>

                            <div className="mt-6 pt-6 border-t border-white/[0.06]">
                                <p className="text-gray-500 text-sm">
                                    <span className="text-gray-600">Địa chỉ: </span>
                                    <span className="text-gray-400">
                                        Tầng 4, 213 Nguyễn Sinh Sắc, Phường Hòa Khánh, Thành phố Đà Nẵng, Việt Nam
                                    </span>
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Values */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-6"
                    >
                        <div className="mb-4">
                            <h3 className="text-2xl text-white mb-4">
                                Tại sao chọn MiniAppify?
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Chúng tôi không chỉ là nhà cung cấp dịch vụ công nghệ, mà còn là đối tác đồng hành
                                cùng doanh nghiệp bạn trong hành trình chuyển đổi số. Với đội ngũ kỹ sư giàu kinh nghiệm
                                và quy trình làm việc chuyên nghiệp, MiniAppify cam kết mang đến những giải pháp tốt nhất.
                            </p>
                        </div>

                        {values.map((val, index) => {
                            const Icon = val.icon;
                            return (
                                <motion.div
                                    key={val.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group flex gap-5 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6 hover:border-cyan-500/20 hover:bg-white/[0.04] transition-all duration-500"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                                        <Icon size={20} className="text-cyan-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-white mb-1">{val.title}</h4>
                                        <p className="text-gray-500 text-sm leading-relaxed">{val.description}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center bg-white/[0.02] border border-white/[0.06] rounded-2xl p-8"
                            >
                                <div className="flex justify-center mb-4">
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 flex items-center justify-center">
                                        <Icon size={24} className="text-cyan-400" />
                                    </div>
                                </div>
                                <div className="text-3xl text-white mb-1">{stat.value}</div>
                                <div className="text-gray-500 text-sm">{stat.label}</div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function InfoRow({
    label,
    value,
    valueClass = 'text-gray-300',
}: {
    label: string;
    value: string;
    valueClass?: string;
}) {
    return (
        <div>
            <span className="text-gray-600">{label}: </span>
            <span className={valueClass}>{value}</span>
        </div>
    );
}
