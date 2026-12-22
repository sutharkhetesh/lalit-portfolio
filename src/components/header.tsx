"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownToLine, ArrowUpRight, Menu, X } from "lucide-react";
import { navigationLinks, profile } from "@/data/profile";

export function Wordmark({ onClick }: {onClick?: () => void}) {
  return (
    <Link href="/" className="wordmark" aria-label="LS. Lalit Suthar, Interior design, homepage" onClick={onClick}>
      <span className="monogram" aria-hidden="true">LS<span>.</span></span>
      <span className="wordmark-text">
        <span className="wordmark-name">Lalit Suthar</span>
        <span className="wordmark-description">Interior design</span>
      </span>
    </Link>
  );
}

export function Header() {
  const path = usePathname();
  const isActive = (href: string) => path === href || (href !== "/" && path.startsWith(href + "/"));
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
  return <header className="site-header">
    <div className="nav-inner">
      <Wordmark onClick={() => setOpen(false)}/>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigationLinks.map(link => <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? "page" : undefined}>{link.label}</Link>)}
      </nav>
      <a className="nav-cv" href={profile.resume} download>Download CV <ArrowDownToLine size={16} aria-hidden="true"/></a>
      <button id="menu-toggle" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        <span>{open ? "Close" : "Menu"}</span>{open ? <X size={21} aria-hidden="true"/> : <Menu size={21} aria-hidden="true"/>}
      </button>
    </div>
    <AnimatePresence>
      {open && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={reduced ? false : {opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:0.22}}>
        {navigationLinks.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={isActive(link.href) ? "page" : undefined}>{link.label}<ArrowUpRight size={22} aria-hidden="true"/></Link>)}
        <a className="mobile-cv" href={profile.resume} download onClick={() => setOpen(false)}>Download CV <ArrowDownToLine size={19} aria-hidden="true"/></a>
      </motion.nav>}
    </AnimatePresence>
  </header>;
}
