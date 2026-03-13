'use client';

import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const navLinks = [
    { label: 'Trang chủ', id: 'home' },
    { label: 'Dịch vụ', id: 'services' },
    { label: 'Quy trình', id: 'process' },
    { label: 'Về chúng tôi', id: 'about' },
    { label: 'Liên hệ', id: 'contact' },
];

const serviceLinks = [
    'Thiết kế Website',
    'Ứng dụng Mobile',
    'Mini Apps Bán Hàng',
    'Chuyển Đổi Số',
    'Phần Mềm Quản Lý',
    'UI/UX Design',
];

export function Footer() {
    return (
        <footer
            className="relative pt-20 pb-8 overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #030818 0%, #020510 100%)',
            }}
        >
            {/* Top gradient line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <img src="/logo.png" alt="MiniAppify" className="h-14 mb-5 brightness-125 drop-shadow-[0_0_12px_rgba(6,182,212,0.5)]" />
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Chuyên gia công thiết kế website, ứng dụng, mini apps bán hàng
                            cho các doanh nghiệp. Chuyển đổi số và hơn thế nữa.
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-600 bg-white/[0.02] border border-white/[0.06] rounded-lg px-3 py-2 inline-flex">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            MST: 0402325262
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="text-white text-sm mb-5 uppercase tracking-wider">Điều hướng</h4>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.id}>
                                    <button
                                        onClick={() => scrollTo(link.id)}
                                        className="text-gray-500 hover:text-gray-300 transition-colors text-sm flex items-center gap-1 group"
                                    >
                                        {link.label}
                                        <ArrowUpRight
                                            size={12}
                                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                                        />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white text-sm mb-5 uppercase tracking-wider">Dịch vụ</h4>
                        <ul className="space-y-3">
                            {serviceLinks.map((service) => (
                                <li key={service}>
                                    <button
                                        onClick={() => scrollTo('services')}
                                        className="text-gray-500 hover:text-gray-300 transition-colors text-sm"
                                    >
                                        {service}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white text-sm mb-5 uppercase tracking-wider">Liên hệ</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={14} className="text-gray-600 mt-1 flex-shrink-0" />
                                <span className="text-gray-500 text-sm">
                                    Tầng 4, 213 Nguyễn Sinh Sắc, P. Hòa Khánh, TP Đà Nẵng
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={14} className="text-gray-600 flex-shrink-0" />
                                <a
                                    href="tel:0926375999"
                                    className="text-gray-500 hover:text-gray-300 transition-colors text-sm"
                                >
                                    0926 375 999
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={14} className="text-gray-600 flex-shrink-0" />
                                <a
                                    href="mailto:support@miniappify.vn"
                                    className="text-gray-500 hover:text-gray-300 transition-colors text-sm"
                                >
                                    support@miniappify.vn
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-white/[0.04] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-xs">
                        &copy; 2026 MiniAppify Company Limited. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-xs text-gray-600">
                        <span>Đà Nẵng, Việt Nam</span>
                        <span className="w-1 h-1 rounded-full bg-gray-700" />
                        <span>ĐKKD: 0402325262</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
