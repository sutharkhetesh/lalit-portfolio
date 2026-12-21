import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { Wordmark } from "./header";

export function ContactCTA() {
  return <section className="contact-cta">
    <div className="container contact-cta-inner" data-reveal>
      <div><p className="eyebrow light-label"><span className="dot"/> AVAILABLE FOR COLLABORATION</p><h2>Let’s create something<br/><em>extraordinary.</em></h2></div>
      <div className="contact-cta-actions"><Link className="button button-light" href="/contact">Start a project <ArrowUpRight size={20}/></Link><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={`tel:${profile.phoneHref}`}>{profile.phone}</a><a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15}/></a></div>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div><Wordmark/><p>{profile.title}<br/>{profile.location}</p></div>
      <nav aria-label="Footer navigation"><Link href="/projects">Work</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><a href={profile.resume} download>Download résumé</a></nav>
      <div className="footer-contact"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={`tel:${profile.phoneHref}`}>{profile.phone}</a><a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Lalit Suthar</span><a href="#top">Back to top <ArrowUp size={14}/></a></div>
  </footer>;
}
