import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, Lightbulb, Target } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = { title: "About", description: "Learn about Socha IT Solutions and our approach to building useful digital products." };

const values = [
  { icon: Lightbulb, title: "Curiosity first", text: "We ask good questions, explore possibilities, and look for the clearest way forward." },
  { icon: Target, title: "Purpose over noise", text: "We focus on what matters to the people using the product and the business behind it." },
  { icon: HeartHandshake, title: "Work together", text: "Open communication and shared understanding make better outcomes possible." },
  { icon: Compass, title: "Keep improving", text: "We learn, refine, and build with care — from the first sketch to the next release." }
];

export default function AboutPage() {
  return (
    <section className="inner-page section-pad">
      <div className="container">
        <div className="page-intro">
          <p className="eyebrow">ABOUT SOCHA / OUR THINKING</p>
          <h1>Technology with<br /><span className="gradient-text">a human point of view.</span></h1>
          <p>Socha IT Solutions is a technology studio focused on making digital ideas useful, accessible, and ready for what comes next.</p>
        </div>
        <div className="about-story">
          <div className="about-story-label"><span>OUR BELIEF</span><span>01 — 04</span></div>
          <h2>We don&apos;t build technology just to make things complicated. We build it to make <em>something better possible.</em></h2>
          <p>We work across design and development to help businesses and founders move from a rough idea to a real digital experience. Our work is guided by clear communication, practical decisions, and attention to detail.</p>
        </div>
        <SectionHeading eyebrow="HOW WE WORK" title="A few principles we build by." />
        <div className="values-grid">
          {values.map(({ icon: Icon, title, text }, index) => (
            <article className="value-card" key={title}><span className="value-number">0{index + 1}</span><Icon size={23} /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
        <div className="about-cta"><div><p className="eyebrow">LET&apos;S BUILD SOMETHING</p><h2>Have a challenge<br />worth solving?</h2></div><Link href="/contact" className="button button-primary">Talk to our team <ArrowUpRight size={17} /></Link></div>
      </div>
    </section>
  );
}
