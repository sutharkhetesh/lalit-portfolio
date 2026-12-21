import type {Metadata} from "next";
import {ProjectGallery} from "@/components/project-gallery";
import {ContactCTA} from "@/components/footer";
import {canonical} from "@/lib/site";

export const metadata:Metadata={title:"Selected Work",description:"Explore seven editorial collections of Lalit Suthar’s original interior design and 3D visualizations.",alternates:canonical("/projects")};

export default function ProjectsPage(){
  return <><section className="container page-intro"><p className="eyebrow"><span className="dot"/> PORTFOLIO / DESIGN COLLECTIONS</p><h1>Spaces, <em>in focus.</em></h1><p>A curated visual archive of original interior design renderings, organized into provisional collections by shared design language and visible features.</p></section><section className="container gallery-section"><ProjectGallery/></section><ContactCTA/></>;
}
