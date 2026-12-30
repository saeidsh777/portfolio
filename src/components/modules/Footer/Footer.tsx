import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import CopyRight from './CopyRight/CopyRight';
import { FaGithub, FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa';
import { BiLogoGmail } from 'react-icons/bi';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '/projects' },
];

export default function Footer() {
    return (
        <footer className="w-full bg-background-dark text-zinc-200 pt-8 sm:pt-16 pb-8 ">
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between gap-6 mb-8 lg:mb-12">
                    <div>
                        <div className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
                            Let’s Build <br className="hidden sm:inline" />
                            <span className="text-green brightness-120">
                                Something Together
                            </span>
                        </div>

                        {/* Status Badge */}
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-zinc-700 shadow-[0_0_20px_rgba(185,231,186,0.06)]">
                            <span className="relative flex size-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75"></span>

                                <span className="relative inline-flex rounded-full size-2.5 bg-green brightness-125"></span>
                            </span>

                            <span className="text-xs font-medium text-zinc-300">
                                Available for freelance & full-time
                            </span>
                        </div>
                    </div>
                </div>

                <div className="rounded-3xl border border-zinc-700 p-6 sm:p-8  grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    {/* Left: Contact Info & Socials (7 cols) */}
                    <div className="md:col-span-7 space-y-4">
                        <div className="space-y-3 text-sm text-zinc-200 flex flex-col sm:flex-row sm: justify-between gap-4">
                            <div className='flex flex-col gap-2'>
                                <div className="flex items-center gap-3 hover:text-white transition-colors">
                                    <MapPin className="size-4 text-green brightness-125 shrink-0" />

                                    <span>Tehran — IRAN</span>
                                </div>

                                <Link
                                    href="mailto:saeidshojaei71@gmail.com"
                                    className="flex items-center gap-3 hover:text-white transition-colors group"
                                >
                                    <Mail className="size-4 text-green brightness-125 shrink-0" />
                                    <span className="group-hover:underline underline-offset-4">
                                        saeidshojaei71@gmail.com
                                    </span>
                                </Link>

                                <Link
                                    href="tel:+989126758409"
                                    dir="ltr"
                                    className="flex items-center justify-end sm:justify-start gap-3 hover:text-white transition-colors w-fit"
                                >
                                    <Phone className="size-4 text-green brightness-125 shrink-0" />
                                    <span>+98 912 675 8409</span>
                                </Link>
                            </div>

                            {/* Branding Watermark / Monogram (Desktop) */}
                            <Link
                                href={'/'}
                                className="relative size-24 shrink-0 block"
                            >
                                <Image
                                    src="/images/Lego-SSHM.svg"
                                    alt="Saeid Shojaei Logo"
                                    fill
                                    className="object-contain"
                                />
                            </Link>
                        </div>

                        {/* Social Buttons */}
                        <div className="pt-3 border-t border-zinc-700 flex items-center gap-3">
                            <a
                                href="https://linkedin.com/in/saeid-shojaei-a8724a233"
                                target="_blank"
                                className="p-2.5 rounded-xl bg-[#191A1D] border border-zinc-800 text-zinc-200 hover:text-green brightness-125 hover:border-green hover:-translate-y-0.5 transition-all"
                            >
                                <FaLinkedinIn className="text-2xl" />
                            </a>

                            <a
                                href="https://github.com/saeidsh777"
                                target="_blank"
                                className="p-2.5 rounded-xl bg-[#191A1D] border border-zinc-800 text-zinc-200 hover:text-green brightness-125 hover:border-green hover:-translate-y-0.5 transition-all"
                            >
                                <FaGithub className="text-2xl" />
                            </a>

                            <a
                                href="https://t.me/saeidshojaei777"
                                target="_blank"
                                className="p-2.5 rounded-xl bg-[#191A1D] border border-zinc-800 text-zinc-200 hover:text-green brightness-125 hover:border-green hover:-translate-y-0.5 transition-all"
                            >
                                <FaTelegramPlane className="text-2xl" />
                            </a>

                            <a
                                href="mailto:saeidshojaei71@gmail.com"
                                className="p-2.5 rounded-xl bg-[#191A1D] border border-zinc-800 text-zinc-200 hover:text-green brightness-125 hover:border-green hover:-translate-y-0.5 transition-all"
                            >
                                <BiLogoGmail className="text-2xl" />
                            </a>
                        </div>
                    </div>

                    {/* Divider for desktop */}
                    <div className="hidden md:block md:col-span-1 h-32 w-px bg-zinc-700 mx-auto" />

                    {/* Right: Quick Links (4 cols) */}
                    <div className="md:col-span-4 flex flex-col space-y-2.5">
                        {navLinks.map(link => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="group flex items-center justify-between py-1 text-sm text-zinc-400 hover:text-green brightness-125 transition-colors"
                            >
                                <span className="font-medium">
                                    {link.label}
                                </span>

                                <ArrowUpRight className="size-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* 3. Bottom Copyright Bar */}
                <div className="mt-12 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
                    <CopyRight />

                    <div className="flex items-center gap-2">
                        <span>Crafted with</span>

                        <span className="text-green brightness-125">
                            Next.js & Tailwind
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
