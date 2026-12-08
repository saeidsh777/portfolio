import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section>
            <div className="h-24 w-px bg-zinc-200 mx-auto rounded-b-2xl relative after:absolute after:content[' '] after:size-1.5 after:bg-green after:rounded-full after:bottom-0 after:inset-s-1/2 after:-translate-x-1/2" />

            <div className="text-center text-sm my-2 tracking-widest text-zinc-600 font-medium">
                HELLO! MY NAME IS
            </div>

            <h1 className="text-[clamp(4rem,6vw+.2rem,10rem)] font-extrabold text-center my-4 leading-none">
                Saeid <br /> Shojaei
            </h1>

            <div className="mt-16 text-center text-sm my-2 tracking-widest text-zinc-600 font-medium">
                FRONT-END DEVELOPER <br />
                (Next JS)
            </div>

            <Link
                className="size-24 lg:size-32 bg-background-dark flex justify-center items-center relative rounded-full mx-auto mt-8 ring-12 ring-zinc-200"
                href="/"
            >
                <Image
                    src="/images/Lego-SSHM.svg"
                    alt="Saeid Shojaei Logo"
                    width={14}
                    height={14}
                    className="w-14 lg:w-18 h-auto"
                    preload
                />
            </Link>
        </section>
    );
}
