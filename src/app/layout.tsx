import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'MiniAppify - Gia công thiết kế Website, Ứng dụng, Mini Apps chuyên nghiệp',
    description:
        'MiniAppify cung cấp giải pháp thiết kế website, ứng dụng mobile, mini apps bán hàng và chuyển đổi số toàn diện cho doanh nghiệp tại Việt Nam. Đối tác công nghệ hàng đầu tại Đà Nẵng.',
    keywords: [
        'thiết kế website',
        'ứng dụng mobile',
        'mini apps',
        'chuyển đổi số',
        'MiniAppify',
        'Đà Nẵng',
    ],
    openGraph: {
        title: 'MiniAppify - Giải pháp công nghệ toàn diện',
        description:
            'Gia công thiết kế Website, Ứng dụng, Mini Apps bán hàng chuyên nghiệp tại Đà Nẵng',
        type: 'website',
        locale: 'vi_VN',
        url: 'https://miniappify.vn',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi">
            <body>{children}</body>
        </html>
    );
}
