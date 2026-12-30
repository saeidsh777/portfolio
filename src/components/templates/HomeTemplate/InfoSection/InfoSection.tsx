import { Quote } from 'lucide-react';

export default function InfoSection() {
    return (
        <section className="mt-16" id="about">
            <h2 className="text-[clamp(1.5rem,3vw+.1rem,2.3rem)] font-extrabold text-center tracking-wide">
                I’m Web Developer based in <br /> TEHRAN / IRAN
            </h2>

            <div className="mt-8 size-16 mx-auto flex items-center justify-center bg-green text-white rounded-full">
                <Quote className="size-6" />
            </div>

            <p className="text-center mx-auto max-w-xl mt-8 text-zinc-600">
                I am a passionate and strong focus on creating exceptional user
                experiences. I trying on transforming complex ideas into
                intuitive and visually appealing designs. With a keen eye for
                detail and a user-centered approach, I strive to deliver
                impactful solutions that engage and delight users. Let&apos;s
                collaborate to bring your digital products to life!
            </p>
        </section>
    );
}
