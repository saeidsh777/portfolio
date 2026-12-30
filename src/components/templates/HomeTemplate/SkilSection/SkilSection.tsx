import SkillBox from '@/components/modules/SkillBox/SkillBox';

export interface SkillItem {
    id: string;
    title: string;
    subtitle: string;
    src: string;
    tags: string[];
}

export const SKILLS: SkillItem[] = [
    {
        id: 'nextjs',
        title: 'Next.js',
        subtitle: 'React Framework',
        src: '/images/Nextjs.png',
        tags: ['App Router', 'SSR', 'Server Components'],
    },
    {
        id: 'react',
        title: 'React.js',
        subtitle: 'UI Library',
        src: '/images/React.png',
        tags: ['Components', 'Hooks', 'React 19'],
    },
    {
        id: 'tailwind',
        title: 'Tailwind CSS',
        subtitle: 'Utility-first CSS',
        src: '/images/TailwindCSS.png',
        tags: ['Responsive UI', 'Design Systems', 'Tailwind v4'],
    },
    {
        id: 'typescript',
        title: 'TypeScript',
        subtitle: 'Typed JavaScript',
        src: '/images/TypeScript.png',
        tags: ['Type Safety', 'Generics', 'Interfaces'],
    },
    {
        id: 'javascript',
        title: 'JavaScript',
        subtitle: 'Core Web Language',
        src: '/images/javascript.png',
        tags: ['ES6+', 'Async/Await', 'DOM'],
    },
    {
        id: 'state-data',
        title: 'State & Data Fetching',
        subtitle: 'Client & Server State',
        src: '/images/zustand.png',
        tags: ['Zustand', 'RESTful APIs', 'Server Actions', 'Data Hydration'],
    },
];


export default function SkilSection() {
    return (
        <section
            className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto"
        >
            {SKILLS.map(skill => (
                <SkillBox
                    key={skill.id}
                    src={skill.src}
                    title={skill.title}
                    subtitle={skill.subtitle}
                    tags={skill.tags}
                />
            ))}
        </section>
    );
}
