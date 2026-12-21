import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Code2, Layers3, Sparkles, Workflow } from "lucide-react";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Services", description: "Web development, product design, mobile experiences, and AI automation from Socha IT Solutions." };
const icons = [Code2, Layers3, Sparkles, Workflow];

export default function ServicesPage() {
  return (
    <section className="inner-page section-pad">
      <div className="container">
        <div className="page-intro">
          <p className="eyebrow">WHAT WE DO / SERVICES</p>
          <h1>Make the next<br /><span className="gradient-text">step your best one.</span></h1>
          <p>From a first version to a more capable digital product, we bring the right mix of thinking, design, and technology.</p>
        </div>
        <div className="service-list">
          {services.map((service, index) => {
            const Icon = icons[index];
            return <article className="service-row" key={service.number}>
              <span className="service-row-number">{service.number}</span>
              <div className="service-row-icon"><Icon size={25} /></div>
              <div className="service-row-copy"><h2>{service.title}</h2><p>{service.description}</p><div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              <ArrowUpRight className="service-row-arrow" size={22} />
            </article>;
          })}
        </div>
        <div className="services-bottom"><p>Not sure what you need yet? That&apos;s okay.</p><Link href="/contact" className="button button-primary">Let&apos;s figure it out <ArrowUpRight size={17} /></Link></div>
      </div>
    </section>
  );
}
