import Link from "next/link";
import { ArrowUpRight, ArrowUp, ArrowDownToLine, Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { navigationLinks, profile } from "@/data/profile";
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
      <div className="footer-brand">
        <Wordmark/>
        <p>{profile.title}</p>
        <p className="footer-location"><MapPin size={16} aria-hidden="true"/>{profile.location}</p>
      </div>
      <nav aria-label="Footer navigation" className="footer-navigation">
        <h2 className="footer-label">Explore</h2>
        {navigationLinks.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        <a href={profile.resume} download className="footer-resume">Download résumé <ArrowDownToLine size={15} aria-hidden="true"/></a>
      </nav>
      <div className="footer-contact">
        <h2 className="footer-label">Get in touch</h2>
        <a href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true"/><span>{profile.email}</span><ArrowUpRight className="footer-link-arrow" size={15} aria-hidden="true"/></a>
        <a href={`tel:${profile.phoneHref}`}><Phone size={17} aria-hidden="true"/><span>{profile.phone}</span><ArrowUpRight className="footer-link-arrow" size={15} aria-hidden="true"/></a>
        <a href={profile.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true"/><span>WhatsApp</span><ArrowUpRight className="footer-link-arrow" size={15} aria-hidden="true"/></a>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>© {new Date().getFullYear()} Lalit Suthar</span>
      <a href="#top" className="footer-top-link">Back to top <span><ArrowUp size={17} aria-hidden="true"/></span></a>
    </div>
  </footer>;
}
