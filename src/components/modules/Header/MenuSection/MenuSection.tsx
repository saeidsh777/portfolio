'use client';
import { Menu, UserRound } from 'lucide-react';
import Link from 'next/link';
import HeaderMenu from '../HeaderMenu/HeaderMenu';
import { useState } from 'react';

export default function MenuSection() {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <div className="h-full flex justify-center items-center gap-3">
            <Link
                className="size-22.5 bg-background-dark hidden lg:flex justify-center items-center text-white"
                href="/contact"
            >
                <UserRound className="size-12" />
            </Link>

            <button
                className="lg:hidden cursor-pointer px-4 text-foreground"
                onClick={() => {
                    setShowMenu(true);
                }}
            >
                <Menu className="size-8" />
            </button>

            <HeaderMenu showMenu={showMenu} setShowMenu={setShowMenu} />
        </div>
    );
}
