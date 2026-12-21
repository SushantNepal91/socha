import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-image-link" aria-label={`View ${project.title} details`}>
        <div className="project-image">
          {project.image.match(/\.(mp4|webm|ogg)(\?.*)?$/i) ? (
            <video src={project.image} autoPlay muted loop playsInline preload="metadata" aria-label={`${project.title} project preview`} />
          ) : (
            <Image src={project.image} alt={`${project.title} project preview`} fill sizes="(max-width: 760px) 100vw, 50vw" />
          )}
          <span className={`status-pill status-${project.status.toLowerCase().replaceAll(" ", "-")}`}>
            <i />{project.status}
          </span>
          <span className="image-arrow"><ArrowUpRight size={19} /></span>
        </div>
      </Link>
      <div className="project-meta">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>
      <div className="project-title-row">
        <div>
          <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
          <p>{project.description}</p>
        </div>
        {project.url && (
          <a className="external-project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} website`}>
            <ExternalLink size={17} />
          </a>
        )}
      </div>
      <div className="tag-list">
        {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
      </div>
    </article>
  );
}
