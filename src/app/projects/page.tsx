import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects", description: "Explore live projects, demos, and work in progress by Socha IT Solutions." };

export default function ProjectsPage() {
  return (
    <section className="inner-page section-pad">
      <div className="container">
        <div className="page-intro">
          <p className="eyebrow">OUR WORK / 2026</p>
          <h1>Projects with<br /><span className="gradient-text">purpose.</span></h1>
          <p>Live products, experiments, and ideas in progress. Explore what we&apos;ve been working on.</p>
        </div>
        <div className="project-grid all-projects-grid">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
        <div className="folder-note"><span>+</span><strong>More projects are on the way.</strong></div>
      </div>
    </section>
  );
}
