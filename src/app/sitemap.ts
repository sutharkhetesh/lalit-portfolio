import type {MetadataRoute} from "next";
import {projects} from "@/data/projects";
import {siteUrl} from "@/lib/site";
export default function sitemap():MetadataRoute.Sitemap{
  if(!siteUrl)return [];
  return ["/","/projects","/about","/contact",...projects.map(p=>`/projects/${p.slug}`)].map(path=>({url:new URL(path,siteUrl).href}));
}
