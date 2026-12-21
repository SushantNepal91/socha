import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title ?? "Project", description: project?.description };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <section className="inner-page project-detail-page section-pad">
      <div className="container">
        <Link href="/projects" className="back-link"><ArrowLeft size={16} /> Back to projects</Link>
        <div className="project-detail-heading">
          <div>
            <p className="eyebrow">{project.category} / {project.year}</p>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
          </div>
          <span className={`status-pill status-${project.status.toLowerCase().replaceAll(" ", "-")}`}><i />{project.status}</span>
        </div>
        <div className="detail-image">
          {project.image.match(/\.(mp4|webm|ogg)(\?.*)?$/i) ? (
            <video src={project.image} controls playsInline preload="metadata" aria-label={`${project.title} preview`} />
          ) : (
            <Image src={project.image} alt={`${project.title} preview`} fill priority sizes="100vw" />
          )}
        </div>
        <div className="detail-content-grid">
          <div><p className="eyebrow">THE PROJECT</p><h2>Making the idea real.</h2></div>
          <div>
            <p className="detail-description">{project.longDescription}</p>
            <p className="eyebrow tech-eyebrow">TECHNOLOGIES & FOCUS</p>
            <div className="tag-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
            {project.url ? (
              <a className="button button-primary detail-visit" href={project.url} target="_blank" rel="noreferrer">Visit live project <ExternalLink size={16} /></a>
            ) : (
              <span className="detail-coming-soon">A public demo link can be added when it is ready.</span>
            )}
          </div>
        </div>
        <div className="next-project-link"><span>HAVE A PROJECT IN MIND?</span><Link href="/contact">Let&apos;s talk <ArrowUpRight size={18} /></Link></div>
      </div>
    </section>
  );
}
