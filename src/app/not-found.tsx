import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <section className="inner-page section-pad"><div className="container not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This page took<br /><span className="gradient-text">another direction.</span></h1><Link href="/" className="button button-primary"><ArrowLeft size={16} /> Back home</Link></div></section>;
}
