'use client';
import { routesNames } from '@/constants/routesNames';
import { usePathname } from 'next/navigation';

export default function RouteName() {
    const pathName = usePathname();

    const currentRoute = routesNames[pathName];

    return <div className="[writing-mode:sideways-lr] tracking-[5px] text-zinc-300 select-none">{currentRoute}</div>;
}
