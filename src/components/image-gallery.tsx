"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type {ProjectImage} from "@/data/projects";
import {SiteImage} from "./site-image";

export function ImageGallery({images,title}:{images:ProjectImage[];title:string}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index,setIndex]=useState(0);
  const reduced=useReducedMotion();
  const active=images[index];
  const move=(direction:number)=>setIndex(i=>(i+direction+images.length)%images.length);
  useEffect(()=>{
    const element=dialog.current;
    if(!element)return;
    const close=()=>{opener.current?.focus();};
    element.addEventListener("close",close);
    return()=>{element.removeEventListener("close",close);};
  },[]);
  function open(i:number,button:HTMLButtonElement){
    opener.current=button;setIndex(i);dialog.current?.showModal();
  }
  return <>
    <div className="detail-gallery">{images.map((image,i)=><figure key={image.src} data-reveal><button className="gallery-image-button" onClick={e=>open(i,e.currentTarget)} aria-label={`Enlarge image: ${image.alt}`}><SiteImage image={image} sizes="(max-width:760px) 94vw, (max-width:1200px) 48vw, 620px"/><span className="image-arrow"><Maximize2 size={21}/></span></button><figcaption><span>{String(i+1).padStart(2,"0")} /</span> {image.alt}</figcaption></figure>)}</div>
    <dialog ref={dialog} className="lightbox" aria-label={`${title} fullscreen gallery`} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}} onKeyDown={e=>{if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1);}}>
      <div className="lightbox-top"><span>{title} / {index+1} of {images.length}</span><button autoFocus aria-label="Close gallery" onClick={()=>dialog.current?.close()}><X/></button></div>
      <motion.div className="lightbox-picture" key={active.src} initial={reduced?false:{opacity:.5}} animate={{opacity:1}} transition={{duration:.18}}><Image src={active.src} alt={active.alt} width={active.width} height={active.height} sizes="95vw" unoptimized/></motion.div>
      <div className="lightbox-controls"><button aria-label="Previous image" disabled={images.length===1} onClick={()=>move(-1)}><ArrowLeft/></button><p aria-live="polite">{active.alt}</p><button aria-label="Next image" disabled={images.length===1} onClick={()=>move(1)}><ArrowRight/></button></div>
    </dialog>
  </>;
}
