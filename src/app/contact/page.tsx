import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { company } from "@/data/company";

export const metadata: Metadata = { title: "Contact", description: "Tell Socha IT Solutions about your project or inquiry." };

export default function ContactPage() {
  return (
    <section className="inner-page section-pad contact-page">
      <div className="container">
        <div className="page-intro">
          <p className="eyebrow">CONTACT / START A CONVERSATION</p>
          <h1>What are you<br /><span className="gradient-text">thinking about?</span></h1>
          <p>Have a project, a question, or just an early idea? Tell us a little about it. We&apos;d love to hear from you.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-aside">
            <div className="contact-detail"><Mail size={19} /><div><span>EMAIL US</span><a href={`mailto:${company.email}`}>{company.email}<ArrowUpRight size={14} /></a></div></div>
            <div className="contact-detail"><MapPin size={19} /><div><span>BASED IN</span><p>{company.location}</p></div></div>
            <p className="contact-aside-note">Share what you&apos;re working on. We&apos;ll take it from there.</p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
