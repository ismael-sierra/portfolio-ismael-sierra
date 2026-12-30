import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import "./Projects.css";

function Projects() {
  return (
    <section className="projects-section">
      <h2 className="projects-title">Proyectos</h2>

      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          lazyImages={index > 0}
        />
      ))}
    </section>
  );
}

export default Projects;
