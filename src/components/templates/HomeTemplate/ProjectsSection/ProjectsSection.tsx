import ProjectCard from "@/components/modules/ProjectCard/ProjectCard";
import { PROJECTS } from "@/data/projects";

export default function ProjectsSection() {
  return (
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {PROJECTS.map(project => (
              <ProjectCard key={project.id} project={project} />
          ))}
      </section>
  );
}
