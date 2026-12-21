import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { images, projects } from "@/data/projects";
import { capabilities, process, profile, software } from "@/data/profile";
import { SiteImage } from "@/components/site-image";
import { ProjectCard } from "@/components/project-card";
import { ContactCTA } from "@/components/footer";
import { SpatialStudy } from "@/components/spatial-study";

export default function Home() {
  return <>
    <section className="container hero" data-hero>
      <div className="hero-copy">
        <p className="eyebrow hero-kicker" data-hero-copy><span className="dot"/> INTERIOR DESIGN & VISUALIZATION</p>
        <h1 data-hero-copy>Spaces beyond<br/><em>ordinary.</em></h1>
        <div className="hero-rule" data-hero-copy/>
        <p className="hero-description" data-hero-copy>I’m Lalit Suthar, a Jaipur-based interior designer creating thoughtful spaces through design and 3D visualization.</p>
        <div className="hero-actions" data-hero-copy><Link className="button" href="/projects">Explore my work <ArrowUpRight size={20}/></Link><Link className="text-link" href="/contact">Get in touch <ArrowRight size={16}/></Link></div>
        <a className="hero-scroll" href="#introduction"><ArrowDown size={17}/> Scroll to discover</a>
      </div>
      <figure className="hero-figure">
        <Link className="hero-image" href="/projects/the-ivory-residence" aria-label="Explore The Ivory Residence" data-hero-image><SiteImage image={images["ivory-living"]} priority sizes="(max-width: 760px) 92vw, 54vw"/><span className="image-arrow"><ArrowUpRight size={25}/></span></Link>
        <figcaption><span>The Ivory Residence</span><span>Interior visualization &nbsp; / &nbsp; 01</span></figcaption>
      </figure>
    </section>
    <section className="container introduction section" id="introduction" data-reveal>
      <p className="eyebrow section-marker"><span className="dot"/> THE DESIGNER</p>
      <div className="intro-main"><h2>Thoughtful spaces.<br/><em>Meaningful experiences.</em></h2><div className="intro-lower"><p>Every interior begins with the way we experience a space. I explore the balance between function, form and atmosphere through spatial planning, careful material choices and realistic visualization.</p><Link className="text-link" href="/about">More about me <ArrowUpRight size={17}/></Link></div></div>
    </section>
    <section className="container section work-section" id="work">
      <div className="section-heading" data-reveal><div><p className="eyebrow">SELECTED WORK</p><h2>Spaces, in focus.</h2></div><Link className="text-link" href="/projects">View all collections <ArrowUpRight size={18}/></Link></div>
      <div className="selected-grid">
        {projects.slice(0,4).map((project,index)=><ProjectCard key={project.slug} project={project} index={index} className={`selected-${index+1}`}/>)}
      </div>
      <div className="work-end"><span>Seven design collections · Twenty original visualizations</span><Link className="text-link" href="/projects">Explore the archive <ArrowRight size={17}/></Link></div>
    </section>
    <SpatialStudy/>
    <section className="container section capabilities" id="capabilities">
      <div className="section-heading" data-reveal><div><p className="eyebrow">WHAT I DO</p><h2>Designed with intent.</h2></div><p className="section-aside">From the first idea to a detailed visual language, each stage is an opportunity to make the space work beautifully.</p></div>
      <div className="capability-list">{capabilities.map(([title,description],i)=><div className="capability" data-reveal key={title}><span className="project-index">{String(i+1).padStart(2,"0")} /</span><h3>{title}</h3><p>{description}</p></div>)}</div>
    </section>
    <section className="process-section section">
      <div className="container"><div className="section-heading" data-reveal><div><p className="eyebrow">APPROACH</p><h2>From idea to atmosphere.</h2></div><p className="section-aside">My proposed design workflow moves from understanding the brief to a resolved spatial concept.</p></div>
      <ol className="process-grid">{process.map(([title,description],i)=><li key={title} data-reveal><span className="process-number">0{i+1}</span><div className="process-line"/><h3>{title}</h3><p>{description}</p></li>)}</ol></div>
    </section>
    <section className="container section about-preview">
      <figure className="portrait" data-reveal><Image src={profile.portrait} width={profile.portraitWidth} height={profile.portraitHeight} alt="Professional portrait of Lalit Suthar in a navy blazer and white shirt" sizes="(max-width:760px) 85vw, 35vw" quality={85}/><figcaption>Behind the design / Lalit Suthar</figcaption></figure>
      <div className="about-preview-copy" data-reveal><p className="eyebrow"><span className="dot"/> A LITTLE ABOUT ME</p><h2>Curiosity shapes<br/> <em>my practice.</em></h2><p>{profile.summary}</p><p>My education in Interior Architecture &amp; Civil Design at Caddesk Lalkhoti, Jaipur, strengthens a design practice grounded in both creative exploration and technical understanding.</p><div className="hero-actions"><Link className="button" href="/about">About me <ArrowUpRight size={18}/></Link><a className="text-link" href={profile.resume} download>Download résumé <ArrowDown size={17}/></a></div></div>
    </section>
    <section className="container software-section" data-reveal><p className="eyebrow">TOOLS OF THE TRADE</p><div className="software-list">{software.map(([name,detail])=><div key={name}><h3>{name}</h3><p>{detail}</p></div>)}</div></section>
    <ContactCTA/>
  </>;
}
