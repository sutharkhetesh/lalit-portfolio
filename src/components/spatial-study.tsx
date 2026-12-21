"use client";

import { Component, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Rotate3D, ArrowUpRight, RotateCcw, RotateCw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const Pavilion=dynamic(()=>import("./pavilion"),{ssr:false,loading:()=> <div className="study-loading">Preparing the pavilion…</div>});
function StudyIllustration(){
  return <svg className="study-illustration" viewBox="0 0 760 490" role="img" aria-label="Illustrated study of three layered architectural arches on a raised plinth">
    <defs><linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F2E7D6"/><stop offset="1" stopColor="#C1A789"/></linearGradient><linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#D9C6AC"/><stop offset="1" stopColor="#AB9171"/></linearGradient></defs>
    <rect width="760" height="490" fill="#d5c3ad"/><path d="M75 362 401 220 697 344 376 471Z" fill="#a48a6d" opacity=".35"/><path d="M104 337 400 209 660 332 369 450Z" fill="url(#ground)"/><path d="M104 337 369 450 369 465 104 351Z" fill="#9a7d60"/><path d="M369 450 660 332 660 347 369 465Z" fill="#b79772"/>
    <g transform="translate(383 83) scale(.63)"><path d="M-116 260V104a116 116 0 0 1 232 0v156H76V104a76 76 0 0 0-152 0v156Z" fill="#9d7f61" stroke="#8e725a" strokeWidth="1"/></g>
    <g transform="translate(351 80) scale(.81)"><path d="M-116 260V104a116 116 0 0 1 232 0v156H76V104a76 76 0 0 0-152 0v156Z" fill="#b49b7e"/><path d="M-116 260V104a116 116 0 0 1 232 0v156H76V104a76 76 0 0 0-152 0v156Z" transform="translate(-12 6)" fill="#d6c4ab"/></g>
    <g transform="translate(316 82)"><path d="M-116 260V104a116 116 0 0 1 232 0v156H76V104a76 76 0 0 0-152 0v156Z" fill="#a98b6c" transform="translate(20 -9)"/><path d="M-116 260V104a116 116 0 0 1 232 0v156H76V104a76 76 0 0 0-152 0v156Z" fill="url(#wall)" stroke="#c5ad8e" strokeWidth="1.1"/></g>
    <ellipse cx="432" cy="313" rx="27" ry="12" fill="#907252"/><path d="M405 279h54v34c0 16-54 16-54 0Z" fill="#9d7a58"/><ellipse cx="432" cy="279" rx="27" ry="12" fill="#b89a77"/>
    <path d="M80 430h80M80 430v-26M680 60h-80M680 60v26" fill="none" stroke="#7a614a" strokeWidth="1"/>
  </svg>;
}
class StudyBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}>{
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed?this.props.fallback:this.props.children;}
}
export function SpatialStudy(){
  const reduced=useReducedMotion();
  const [active,setActive]=useState(false);
  const [angle,setAngle]=useState(0);
  const interactive=active && !reduced;
  const [message,setMessage]=useState("");
  function enable(){
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches){
      setMessage("The static study is available in your current viewing mode.");return;
    }
    try{
      const canvas=document.createElement("canvas"),gl=canvas.getContext("webgl2",{failIfMajorPerformanceCaveat:true});
      if(!gl){setMessage("Interactive 3D is unavailable on this device. The illustrated study is shown.");return;}
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      setActive(true);setAngle(0);setMessage("Drag the pavilion or use the rotation buttons to explore its form.");
    }catch{setMessage("Interactive 3D is unavailable on this device. The illustrated study is shown.");}
  }
  return <section className="spatial-section section">
    <div className="container spatial-grid">
      <div className="spatial-copy" data-reveal><p className="eyebrow light-label"><span className="dot"/> AN EXPLORATION OF FORM</p><h2>Space between<br/><em>the lines.</em></h2><p>Light, proportion and rhythm can transform even the simplest architectural gesture. Explore an abstract pavilion inspired by the curved forms and warm material palette of the portfolio.</p><p className="study-note">Interactive architectural study created for this website.</p><motion.button whileTap={reduced?undefined:{scale:.98}} className="button button-light" onClick={interactive?()=>{setActive(false);setMessage("");}:enable}>{interactive?"Return to illustration":"Explore in 3D"} {interactive?<ArrowUpRight size={19}/>:<Rotate3D size={19}/>}</motion.button><p className="study-status" role="status">{message}</p></div>
      <figure className="spatial-figure"><div className="study-frame">{interactive?<StudyBoundary fallback={<StudyIllustration/>}><Pavilion angle={angle}/><div className="study-controls"><button aria-label="Rotate pavilion left" onClick={()=>setAngle(a=>a-Math.PI/8)}><RotateCcw size={19}/></button><button aria-label="Rotate pavilion right" onClick={()=>setAngle(a=>a+Math.PI/8)}><RotateCw size={19}/></button></div></StudyBoundary>:<StudyIllustration/>}</div><figcaption><span>FORM STUDY / LAYERED ARCHES</span><span>{interactive?"INTERACTIVE":"ILLUSTRATION"}</span></figcaption></figure>
    </div>
  </section>;
}
