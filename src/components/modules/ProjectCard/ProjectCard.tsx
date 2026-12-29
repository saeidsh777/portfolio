import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { ProjectItem } from '@/data/projects';
import { BsGithub } from 'react-icons/bs';

export default function ProjectCard({ project }: { project: ProjectItem }) {
    return (
        <article className="flex flex-col rounded-3xl border border-zinc-100 bg-white hover:shadow transition-all duration-300 overflow-hidden">
            <div className="group relative w-full aspect-16/10 bg-zinc-100">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-[object-position] duration-9000 ease-linear group-hover:object-bottom"
                />
            </div>

            <div className="flex flex-col justify-between h-full p-4">
                <div>
                    <div className="mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium text-green bg-green/10 border border-green/20">
                            {project.category}
                        </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-2">
                        {project.title}
                    </h3>

                    <p className="text-sm text-zinc-600 leading-relaxed mb-6 h-full max-h-16 overflow-y-auto">
                        {project.description}
                    </p>

                    <div className="flex gap-2 mb-4 mt-auto overflow-x-auto pb-2">
                        {project.tags.map(tag => (
                            <span
                                key={tag}
                                className="text-xs text-nowrap px-3 py-1 rounded-lg bg-zinc-50 text-zinc-700 border border-zinc-300/40"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* 5. Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                    {project.demoUrl && (
                        <Link
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-green hover:brightness-110 text-white font-medium text-sm transition-all duration-200"
                        >
                            <ExternalLink className="size-4 shrink-0" />
                            <span>Live Demo</span>
                        </Link>
                    )}

                    {project.githubUrl && (
                        <Link
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-100  hover:bg-zinc-200 text-foreground border border-zinc-300 font-medium text-sm transition-all duration-200"
                        >
                            <BsGithub className="size-4 shrink-0" />
                            <span>View Source</span>
                        </Link>
                    )}
                </div>
            </div>
        </article>
    );
}
