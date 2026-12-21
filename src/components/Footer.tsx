import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { company } from "@/data/company";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="eyebrow">HAVE A GOOD IDEA?</p>
            <h2>Let&apos;s make<br /><span>something matter.</span></h2>
          </div>
          <Link href="/contact" className="round-link" aria-label="Contact Socha IT">
            <MoveUpRight size={26} />
          </Link>
        </div>
        <div className="footer-bottom">
          <Logo />
          <p>Thoughtful technology. Useful outcomes.</p>
          <a href={`mailto:${company.email}`}>{company.email}<ArrowUpRight size={14} /></a>
          <span>© {new Date().getFullYear()} Socha IT Solutions</span>
        </div>
      </div>
    </footer>
  );
}
