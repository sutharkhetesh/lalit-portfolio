import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { SiteImage } from "./site-image";

export function ProjectCard({project,index,className=""}:{project:Project;index:number;className?:string}) {
  return <article className={`project-card ${className}`} data-reveal>
    <Link href={`/projects/${project.slug}`} className="project-link">
      <div className="project-image"><SiteImage image={project.preview} sizes="(max-width: 700px) 94vw, (max-width: 1200px) 55vw, 680px"/><span className="image-arrow" aria-hidden="true"><ArrowUpRight size={25}/></span></div>
      <div className="project-meta"><span className="project-index">{String(index+1).padStart(2,"0")} /</span><div><h3>{project.title}</h3><p>{project.category}</p></div><ArrowUpRight className="project-arrow" size={23} aria-hidden="true"/></div>
    </Link>
  </article>;
}
