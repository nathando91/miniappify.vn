'use client';

import { motion } from 'motion/react';
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    ArrowRight,
    MessageCircle,
} from 'lucide-react';
import { useState } from 'react';

const contactInfo = [
    {
        icon: Mail,
        title: 'Email',
        content: 'support@miniappify.vn',
        link: 'mailto:support@miniappify.vn',
        color: 'from-cyan-500/20 to-blue-500/20',
        iconBg: 'bg-cyan-500/10 border-cyan-500/20',
        iconColor: 'text-cyan-400',
    },
    {
        icon: Phone,
        title: 'Điện thoại',
        content: '0926 375 999',
        link: 'tel:0926375999',
        color: 'from-green-500/20 to-emerald-500/20',
        iconBg: 'bg-green-500/10 border-green-500/20',
        iconColor: 'text-green-400',
    },
    {
        icon: MapPin,
        title: 'Văn phòng',
        content: 'Tầng 4, 213 Nguyễn Sinh Sắc, P. Hòa Khánh, TP Đà Nẵng',
        link: null,
        color: 'from-purple-500/20 to-violet-500/20',
        iconBg: 'bg-purple-500/10 border-purple-500/20',
        iconColor: 'text-purple-400',
    },
    {
        icon: Clock,
        title: 'Giờ làm việc',
        content: 'Thứ 2 - Thứ 6: 8:00 - 17:30',
        link: null,
        color: 'from-orange-500/20 to-amber-500/20',
        iconBg: 'bg-orange-500/10 border-orange-500/20',
        iconColor: 'text-orange-400',
    },
];

export function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = `[Liên hệ] ${formData.name} - ${formData.service || 'Tư vấn chung'}`;
        const body = `Tên: ${formData.name}\nEmail: ${formData.email}\nSĐT: ${formData.phone}\nDịch vụ: ${formData.service}\n\nNội dung:\n${formData.message}`;
        window.open(
            `mailto:support@miniappify.vn?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        );
    };

    return (
        <section
            id="contact"
            className="relative py-32 overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #030818 0%, #0a1230 50%, #030818 100%)',
            }}
        >
            {/* Background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[200px]" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[200px]" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-block text-cyan-400 text-sm tracking-widest uppercase mb-4"
                    >
                        Liên hệ
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl text-white mb-6"
                    >
                        Bắt đầu dự án{' '}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            của bạn
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        Liên hệ ngay để nhận tư vấn miễn phí và báo giá chi tiết cho dự án của bạn
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-4">
                        {contactInfo.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group bg-white/[0.02] border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.12] transition-all duration-500"
                                >
                                    <div className="flex items-start gap-4">
                                        <div
                                            className={`w-11 h-11 rounded-lg ${item.iconBg} border flex items-center justify-center flex-shrink-0`}
                                        >
                                            <Icon size={18} className={item.iconColor} />
                                        </div>
                                        <div>
                                            <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                                                {item.title}
                                            </div>
                                            {item.link ? (
                                                <a
                                                    href={item.link}
                                                    className="text-gray-300 hover:text-white transition-colors text-sm"
                                                >
                                                    {item.content}
                                                </a>
                                            ) : (
                                                <p className="text-gray-300 text-sm">{item.content}</p>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}

                        {/* Quick CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="mt-6 flex flex-col gap-3"
                        >
                            <a
                                href="tel:0926375999"
                                className="group flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3.5 rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
                            >
                                <Phone size={18} />
                                Gọi ngay: 0926 375 999
                                <ArrowRight
                                    size={16}
                                    className="group-hover:translate-x-1 transition-transform"
                                />
                            </a>
                            <a
                                href="https://zalo.me/0926375999"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-3 bg-white/[0.05] border border-white/[0.1] text-gray-300 px-6 py-3.5 rounded-xl hover:bg-white/[0.08] hover:text-white transition-all"
                            >
                                <MessageCircle size={18} className="text-cyan-400" />
                                Chat Zalo
                            </a>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-3"
                    >
                        <form
                            onSubmit={handleSubmit}
                            className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8"
                        >
                            <h3 className="text-white text-xl mb-6 flex items-center gap-3">
                                <Send size={20} className="text-cyan-400" />
                                Gửi yêu cầu tư vấn
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="text-gray-500 text-xs uppercase tracking-wider mb-2 block">
                                        Họ và tên *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-colors text-sm"
                                        placeholder="Nguyễn Văn A"
                                    />
                                </div>
                                <div>
                                    <label className="text-gray-500 text-xs uppercase tracking-wider mb-2 block">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-colors text-sm"
                                        placeholder="email@example.com"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="text-gray-500 text-xs uppercase tracking-wider mb-2 block">
                                        Số điện thoại
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) =>
                                            setFormData({ ...formData, phone: e.target.value })
                                        }
                                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-colors text-sm"
                                        placeholder="0912 345 678"
                                    />
                                </div>
                                <div>
                                    <label className="text-gray-500 text-xs uppercase tracking-wider mb-2 block">
                                        Dịch vụ quan tâm
                                    </label>
                                    <select
                                        value={formData.service}
                                        onChange={(e) =>
                                            setFormData({ ...formData, service: e.target.value })
                                        }
                                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 text-white focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-colors text-sm appearance-none"
                                    >
                                        <option value="" className="bg-[#0a1230]">Chọn dịch vụ</option>
                                        <option value="website" className="bg-[#0a1230]">Thiết kế Website</option>
                                        <option value="mobile" className="bg-[#0a1230]">Ứng dụng Mobile</option>
                                        <option value="miniapp" className="bg-[#0a1230]">Mini Apps</option>
                                        <option value="digital" className="bg-[#0a1230]">Chuyển đổi số</option>
                                        <option value="software" className="bg-[#0a1230]">Phần mềm quản lý</option>
                                        <option value="uiux" className="bg-[#0a1230]">UI/UX Design</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="text-gray-500 text-xs uppercase tracking-wider mb-2 block">
                                    Mô tả yêu cầu *
                                </label>
                                <textarea
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={(e) =>
                                        setFormData({ ...formData, message: e.target.value })
                                    }
                                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-colors resize-none text-sm"
                                    placeholder="Mô tả chi tiết về dự án hoặc yêu cầu của bạn..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="group w-full relative"
                            >
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur opacity-40 group-hover:opacity-70 transition-opacity" />
                                <div className="relative bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3.5 rounded-xl flex items-center justify-center gap-3">
                                    <Send size={18} />
                                    Gửi yêu cầu tư vấn
                                    <ArrowRight
                                        size={16}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </div>
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
