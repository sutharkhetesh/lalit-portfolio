"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";

const links = [{href:"/projects",label:"Work"},{href:"/about",label:"About"},{href:"/contact",label:"Contact"}];

export function Wordmark() {
  return <Link href="/" className="wordmark" aria-label="LS. Lalit Suthar homepage"><span className="monogram" aria-hidden="true">LS<span>.</span></span><span className="wordmark-name">LALIT<br/>SUTHAR</span></Link>;
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return <header className="site-header" id="top">
    <div className="nav-inner">
      <Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(link => <Link key={link.href} href={link.href} aria-current={path.startsWith(link.href) ? "page" : undefined}>{link.label}</Link>)}
      </nav>
      <a className="nav-cv" href={profile.resume} download>Download CV <ArrowUpRight size={16} aria-hidden="true"/></a>
      <button id="menu-toggle" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    <AnimatePresence>
      {open && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={reduced ? false : {opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:0.22}}>
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={path.startsWith(link.href) ? "page" : undefined}>{link.label}<ArrowUpRight aria-hidden="true"/></Link>)}
        <a href={profile.resume} download onClick={() => setOpen(false)}>Download CV <ArrowUpRight aria-hidden="true"/></a>
      </motion.nav>}
    </AnimatePresence>
  </header>;
}
