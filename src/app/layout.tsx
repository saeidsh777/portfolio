import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import Header from '../components/modules/Header/Header';
import Image from 'next/image';
import Aside from '../components/modules/Aside/Aside';

const outfit = Outfit({
    variable: '--font-outfit-sans',
    subsets: ['latin'],
    weight: 'variable',
    display: 'swap',
});

export const metadata: Metadata = {
    metadataBase: new URL('https://your-domain.com'),

    title: {
        default: 'Saeid Shojaei | Next.js Developer',
        template: '%s | Saeid Shojaei',
    },

    description:
        'Saeid Shojaei is a Next.js developer building fast, accessible, and modern web applications.',

    applicationName: 'Saeid Shojaei Portfolio',
    authors: [{ name: 'Saeid Shojaei' }],
    creator: 'Saeid Shojaei',

    icons: {
        icon: '/images/Lego-SSHM.svg',
        shortcut: '/images/Lego-SSHM.svg',
        apple: '/images/Lego-SSHM.svg',
    },

    openGraph: {
        title: 'Saeid Shojaei | Next.js Developer',
        description:
            'Explore the portfolio and projects of Saeid Shojaei, a developer focused on Next.js and modern web technologies.',
        type: 'website',
        siteName: 'Saeid Shojaei',
        locale: 'en_US',
        images: [
            {
                url: '/images/saeid-shojaei.png',
                width: 1200,
                height: 630,
                alt: 'Saeid Shojaei — Next.js Developer',
            },
        ],
    },

    // twitter: {
    //     card: 'summary_large_image',
    //     title: 'Saeid Shojaei | Next.js Developer',
    //     description:
    //         'Portfolio, projects, and work by Saeid Shojaei, a Next.js developer.',
    //     images: ['/images/og-image.png'],
    // },

    // robots: {
    //     index: true,
    //     follow: true,
    // },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang="en"
            className={`${outfit.variable} ${outfit.className} antialiased`}
            // data-theme="dark"
        >
            <body cz-shortcut-listen="true">
                <Header />

                <main className="flex lg:h-[calc(100dvh-90px)]">
                    <Aside />

                    <div className="lg:grid lg:grid-cols-3 lg:h-[calc(100dvh-90px)]">
                        <div className="col-span-2 h-auto overflow-y-auto">
                            {children}
                        </div>

                        <section className="border- border-zinc- overflow-hidden h-full shrink-0 bg-linear-to-r from-white to-zinc-200">
                            <Image
                                src={'/images/saeid-shojaei.png'}
                                alt="My Photo"
                                height={500}
                                width={500}
                                className="size-full object-cover"
                            />
                        </section>
                    </div>
                </main>
            </body>
        </html>
    );
}
