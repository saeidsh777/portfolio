'use client';

import { Dispatch, SetStateAction } from 'react';
import { Folder, Home, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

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
                className={`absolute top-0 inset-s-0 z-50 max-w-xs w-full h-dvh bg-background transition-transform duration-300 ease-in-out  flex flex-col justify-between flex-1 ${
                    showMenu ? 'translate-x-0' : '-translate-x-60'
                }`}
            >
                <div>
                    <div className="p-4 pb-0">
                        <div className="flex justify-end">
                            <button
                                onClick={() => setShowMenu(false)}
                                className="cursor-pointer size-8 border border-zinc-200 rounded-full flex justify-center items-center text-zinc-500 hover:border-zinc-300 hover:text-zinc-600 transition-colors"
                                aria-label="Close menu"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex gap-2 items-center pb-8 pt-4 border-b border-zinc-200">
                            <div className="size-16 rounded-full overflow-hidden relative shrink-0">
                                <Image
                                    src={'/images/saeid-shojaei.png'}
                                    alt="saeid shojaei image"
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            <div className="flex flex-col">
                                <span className="text-lg font-semibold">
                                    Saeid Shojaei
                                </span>
                                <span className="text-xs">
                                    Frontend Developer (Next.js)
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <Link
                            className="flex items-center gap-2 p-4 hover:bg-zinc-100 text-xl cursor-pointer text-foreground font-semibold "
                            href={'/'}
                            onClick={() => setShowMenu(false)}
                        >
                            <Home />

                            <span>Home</span>
                        </Link>

                        <Link
                            className="flex items-center gap-2 p-4 hover:bg-zinc-100 text-xl cursor-pointer text-foreground font-semibold "
                            href={'/projects'}
                            onClick={() => setShowMenu(false)}
                        >
                            <Folder />

                            <span>PROJECTS</span>
                        </Link>
                    </div>
                </div>

                <div className="p-4 bg-background-dark flex justify-center">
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
        </section>
    );
}
