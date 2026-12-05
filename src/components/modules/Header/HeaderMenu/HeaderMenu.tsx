'use client';

import { Dispatch, SetStateAction } from 'react';
import NavLink from '../NavLink/NavLink';

export default function HeaderMenu({
    showMenu,
    setShowMenu,
}: {
    showMenu: boolean;
    setShowMenu: Dispatch<SetStateAction<boolean>>;
}) {
    return (
        <section
            className={`lg:hidden fixed top-0 inset-e-0 z-50 w-full h-dvh backdrop-blur-[2px] transition-all duration-300 ease-in-out ${
                showMenu
                    ? 'opacity-100 bg-black/20'
                    : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => setShowMenu(false)}
        >
            <div
                className={`absolute top-0 inset-s-0 z-50 w-64 h-dvh p-4 bg-background transition-transform duration-300 ease-in-out ${
                    showMenu ? 'translate-x-0' : '-translate-x-60'
                }`}
            >
                <div className="flex justify-end">
                    <button
                        onClick={() => setShowMenu(false)}
                        className="cursor-pointer text-white p-1"
                        aria-label="Close menu"
                    >
                        <span className="size-6" />
                    </button>
                </div>

                <ul className=" flex flex-col gap-6">
                    <li onClick={() => setShowMenu(false)}>
                        <NavLink href="/" title="HOME" />
                    </li>
                    <li onClick={() => setShowMenu(false)}>
                        <NavLink href="/projects" title="PROJECT" />
                    </li>
                    <li onClick={() => setShowMenu(false)}>
                        <NavLink href="/contact" title="CONTACT" />
                    </li>
                </ul>
            </div>
        </section>
    );
}
