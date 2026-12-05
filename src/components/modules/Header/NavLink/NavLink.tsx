'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLink({
    href,
    title,
}: {
    href: string;
    title: string;
}) {
    const pathName = usePathname();

    const activeClass = `after:absolute after:content[' '] after:size-1.5 after:bg-green after:rounded-full after:-inset-s-2.5 after:top-1/2 after:-translate-y-1/2 after:animate-pulse`;

    return (
        <Link
            className={`text-sm text-foreground  relative ${pathName === href && activeClass}`}
            href={href}
        >
            {title}
        </Link>
    );
}
