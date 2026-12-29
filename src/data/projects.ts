export interface ProjectItem {
    id: string;
    category: string;
    title: string;
    description: string;
    image: string;
    demoUrl?: string;
    githubUrl?: string;
    tags: string[];
}

export const PROJECTS: ProjectItem[] = [
    {
        id: 'pphm-news',
        category: 'Cybersecurity & Media',
        title: 'PPHM Hacker News',
        description:
            'Cybersecurity and tech news portal featuring interactive headline sliders, categorized threat reporting, dynamic layouts, and responsive media feeds.',
        image: '/images/pphmnews.com.png',
        demoUrl: 'https://pphmnews.com',
        tags: [
            'Next.js 15',
            'React 19',
            'Tailwind CSS',
            'Swiper.js',
            'REST APIs',
        ],
    },

    {
        id: 'next-week',
        category: 'Event Platform & SaaS',
        title: 'NextWeek',
        description:
            'Interactive weekend event & tour discovery platform. Features rich-text publishing (TipTap), interactive Leaflet maps, client-side HEIC/image compression, QR scanning, multi-language (i18n), and Zustand state architecture.',
        image: '/images/nextweek.ir.png',
        demoUrl: 'https://nextweek.ir',
        tags: [
            'Next.js 15',
            'React 19',
            'TypeScript',
            'Tailwind v4',
            'Zustand',
            'Leaflet',
            'TipTap',
            'i18n',
        ],
    },
];
