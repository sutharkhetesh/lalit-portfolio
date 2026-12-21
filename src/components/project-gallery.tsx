"use client";

import {useState} from "react";
import {projects} from "@/data/projects";
import {ProjectCard} from "./project-card";

const filters = ["All", "Residential", "Bedroom", "Workspace"];
export function ProjectGallery() {
  const [filter,setFilter] = useState("All");
  const visible = projects.filter(p=>filter==="All" || p.filter===filter);
  return <><div className="filter-bar" aria-label="Filter design collections">{filters.map(item=><button key={item} type="button" aria-pressed={filter===item} className={filter===item?"active":""} onClick={()=>setFilter(item)}>{item}</button>)}<span aria-live="polite">{visible.length} collections</span></div>
    <div className="gallery-grid">{visible.map(p=><ProjectCard project={p} index={projects.indexOf(p)} key={p.slug}/>)}</div></>;
}
