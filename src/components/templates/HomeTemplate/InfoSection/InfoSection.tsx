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
                I'm a Frontend Developer specializing in React, Next.js, and TypeScript. I focus on building modern, responsive, and user-friendly web applications.
I enjoy turning complex ideas into intuitive digital experiences, writing maintainable code, and solving real-world development challenges.
I'm always looking to improve my skills and collaborate with teams on meaningful products.
            </p>
        </section>
    );
}
