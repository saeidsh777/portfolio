'use client';
import { useState } from 'react';
import Link from 'next/link';
import NavLink from './NavLink/NavLink';
import Image from 'next/image';
import { Menu, UserRound } from 'lucide-react';
import HeaderMenu from './HeaderMenu/HeaderMenu';

export default function Header() {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <header className="sticky top-0 inset-s-0 flex justify-between items-center h-18 lg:h-22.5 bg-background border-b border-zinc-200">
            <Link
                className="size-18 lg:size-22.5 bg-background-dark flex justify-center items-center relative"
                href="/"
            >
                <Image
                    src="/images/Lego-SSHM.svg"
                    alt="Saeid Shojaei Logo"
                    width={14}
                    height={14}
                    className="w-10 lg:w-14 h-auto"
                    preload
                />
            </Link>

            <nav className="hidden lg:block">
                <ul className="flex items-center gap-8">
                    <li>
                        <NavLink href="/" title="HOME" />
                    </li>
                    <li>
                        <NavLink href="/projects" title="PROJECT" />
                    </li>
                    <li>
                        <NavLink href="/contact" title="CONTACT" />
                    </li>
                </ul>
            </nav>

            <div className="h-full flex justify-center items-center gap-3">
                <Link
                    className="size-22.5 bg-background-dark hidden lg:flex justify-center items-center text-white"
                    href="/contact"
                >
                    <UserRound className="size-12" />
                </Link>

                <button
                    className="lg:hidden cursor-pointer px-4"
                    onClick={() => {
                        setShowMenu(true);
                    }}
                >
                    <Menu className="size-8" />
                </button>
            </div>

            <HeaderMenu showMenu={showMenu} setShowMenu={setShowMenu} />
        </header>
    );
}
