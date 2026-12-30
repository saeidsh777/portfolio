import Image from 'next/image';

export default function MyImage() {
    return (
        <section className="hidden lg:block overflow-hidden h-full shrink-0 bg-linear-to-r from-white to-zinc-200 select-none">
            <Image
                src={'/images/saeid-shojaei.png'}
                alt="My Photo"
                height={500}
                width={500}
                draggable={false}
                className="size-full object-cover "
                preload
            />
        </section>
    );
}
