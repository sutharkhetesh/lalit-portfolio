import { notFound } from "next/navigation";
import type {Metadata} from "next";
import Link from "next/link";
import {ArrowLeft,ArrowRight,ArrowUpRight} from "lucide-react";
import {findProject,projects} from "@/data/projects";
import {SiteImage} from "@/components/site-image";
import {ImageGallery} from "@/components/image-gallery";
import {ContactCTA} from "@/components/footer";
import {canonical,siteUrl} from "@/lib/site";

export function generateStaticParams(){return projects.map(project=>({slug:project.slug}));}
export const dynamicParams=false;
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const project=findProject((await params).slug);
  if(!project)return {};
  return {title:project.title,description:project.intro,alternates:canonical(`/projects/${project.slug}`),openGraph:{title:project.title,description:project.intro,images:[{url:project.cover.src,width:project.cover.width,height:project.cover.height,alt:project.cover.alt}]}};
}
export default async function ProjectPage({params}:Props){
  const project=findProject((await params).slug);if(!project)notFound();
  const index=projects.indexOf(project),previous=projects[(index+projects.length-1)%projects.length],next=projects[(index+1)%projects.length];
  const schema={"@context":"https://schema.org","@type":"CreativeWork",name:project.title,description:project.concept,creator:{"@type":"Person",name:"Lalit Suthar"},genre:project.category,image:project.images.map(i=>siteUrl?new URL(i.src,siteUrl).href:i.src)};
  return <>
    <section className="container detail-intro" data-hero><Link href="/projects" className="text-link"><ArrowLeft size={16}/> All work</Link><div className="detail-title" data-hero-copy><div><p className="eyebrow">{String(index+1).padStart(2,"0")} / {project.category}</p><h1>{project.title}</h1></div><p>{project.intro}</p></div><figure className="detail-cover" data-hero-image><SiteImage image={project.cover} priority sizes="94vw"/><figcaption>Original interior visualization / {project.title}</figcaption></figure></section>
    <section className="container section project-concept" data-reveal><div><p className="eyebrow">DESIGN CONCEPT</p><h2>Space &amp; <em>character.</em></h2></div><div><p className="large-copy">{project.concept}</p><p className="small-note">Editorial design collection of original visualizations, grouped by visible aesthetic and spatial features.</p><ul className="detail-list">{project.details.map(detail=><li key={detail}>{detail}</li>)}</ul></div></section>
    <section className="container palette-section" data-reveal><p className="eyebrow">MATERIAL &amp; COLOR OBSERVATIONS</p><div className="palette">{project.palette.map(item=><div key={item.name}><span style={{backgroundColor:item.color}}/><p>{item.name}</p></div>)}</div></section>
    <section className="container section"><div className="section-heading"><div><p className="eyebrow">THE VISUAL STORY</p><h2>In detail.</h2></div><p className="section-aside">Select any image to explore it in full resolution.</p></div><ImageGallery images={project.images} title={project.title}/></section>
    <section className="container next-projects"><Link href={`/projects/${previous.slug}`}><span><ArrowLeft size={16}/> PREVIOUS COLLECTION</span><h3>{previous.title}</h3></Link><Link href={`/projects/${next.slug}`}><span>NEXT COLLECTION <ArrowRight size={16}/></span><h3>{next.title} <ArrowUpRight size={25}/></h3></Link></section>
    <ContactCTA/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  </>;
}
