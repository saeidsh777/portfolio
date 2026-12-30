import { PROJECTS } from '@/data/projects';
import LineTitle from '../modules/LineTitle/LineTitle';
import ProjectCard from '../modules/ProjectCard/ProjectCard';

export default function ProjectsTemplate() {
    return (
        <div className="px-4 pb-16">
            <LineTitle title="Projects" />

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
                {PROJECTS.map(project => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </section>
        </div>
    );
}
