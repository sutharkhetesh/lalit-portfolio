import Link from "next/link";
import {ArrowRight} from "lucide-react";
export default function NotFound(){return <section className="container page-intro not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>A different <em>direction.</em></h1><p>This page is unavailable. Explore the portfolio to find your way back.</p><Link href="/projects" className="button">Explore work <ArrowRight size={18}/></Link></section>;}
