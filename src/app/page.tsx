import Link from "next/link";
import { ArrowDown, ArrowUpRight, Code2, Layers3, Sparkles, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { featuredProjects } from "@/data/projects";
import { services } from "@/data/services";
import { company } from "@/data/company";

const icons = [Code2, Layers3, Sparkles, Workflow];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="live-dot" /> INDEPENDENT DIGITAL STUDIO · NEPAL</p>
            <h1>Ideas deserve<br />to <span className="gradient-text">work beautifully.</span></h1>
            <p className="hero-description">{company.tagline} We partner with people and teams to design, build, and improve digital experiences.</p>
            <div className="hero-actions">
              <Link href="/projects" className="button button-primary">Explore our work <ArrowUpRight size={17} /></Link>
              <Link href="/contact" className="text-link">Start a conversation <ArrowUpRight size={16} /></Link>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract illustration representing connected digital systems">
            <div className="art-grid" />
            <div className="art-ring ring-one" />
            <div className="art-ring ring-two" />
            <div className="art-core"><span>S</span><i /></div>
            <div className="art-node node-a"><Code2 size={19} /></div>
            <div className="art-node node-b"><Layers3 size={19} /></div>
            <div className="art-node node-c"><Sparkles size={19} /></div>
            <div className="art-label label-a">DESIGN</div>
            <div className="art-label label-b">DEVELOP</div>
            <div className="art-caption">THOUGHTFUL BY DESIGN<br /><b>BUILT TO BE USEFUL</b></div>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span><ArrowDown size={15} />
            <span className="hero-bottom-right">WEB · PRODUCT · DIGITAL</span>
          </div>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="container intro-grid">
          <p className="eyebrow">01 / WHO WE ARE</p>
          <div>
            <h2>Good technology should feel <span>simple, useful, and human.</span></h2>
            <div className="intro-bottom">
              <p>We bring strategy, design, and development together to help turn complex ideas into clear digital experiences. From a first launch to the next stage of growth, we focus on work that makes a difference.</p>
              <Link href="/about" className="circle-text-link">More about us <span><ArrowUpRight size={18} /></span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="projects-section section-pad">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="02 / SELECTED WORK" title="A few things we've made." description="A selection of live work and concepts. Every project starts with a problem worth solving." />
            <Link href="/projects" className="text-link desktop-only">All projects <ArrowUpRight size={16} /></Link>
          </div>
          <div className="project-grid">
            {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <div className="mobile-all-projects"><Link href="/projects" className="button button-outline">Explore all projects <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="services-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="03 / WHAT WE DO" title="From first thought to finished product." description="Flexible digital services for teams that want to move forward with confidence." />
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = icons[index];
              return (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top"><span>{service.number}</span><Icon size={22} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </article>
              );
            })}
          </div>
          <Link href="/services" className="text-link services-link">Discover our services <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="statement-section">
        <div className="container statement-inner">
          <p className="eyebrow">THE SOCHA APPROACH</p>
          <h2>Less noise.<br /><span>More meaningful</span><br />digital work.</h2>
          <p>We believe in clear thinking, considered design, and dependable development. No unnecessary complexity — just the right solution for the job.</p>
          <Link href="/contact" className="button button-light">Have a project in mind? <ArrowUpRight size={17} /></Link>
        </div>
        <div className="statement-decoration">S<span>.</span></div>
      </section>
    </>
  );
}
