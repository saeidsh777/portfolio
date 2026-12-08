import Image from 'next/image';
import Link from 'next/link';

export default function Logo() {
    return (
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
    );
}
