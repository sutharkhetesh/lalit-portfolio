"use client";

import {useState,type FormEvent} from "react";
import {ArrowUpRight,Mail} from "lucide-react";
import {profile} from "@/data/profile";
import {inquiryText,projectTypes,validateInquiry,type InquiryErrors} from "@/lib/contact";

export function ContactForm({configured}:{configured:boolean}){
  const [errors,setErrors]=useState<InquiryErrors>({});
  const [status,setStatus]=useState("");
  const [pending,setPending]=useState(false);
  const [draft,setDraft]=useState("");
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setStatus("");setDraft("");
    const {data,errors:validation}=validateInquiry(Object.fromEntries(new FormData(event.currentTarget)));
    setErrors(validation);
    if(Object.keys(validation).length){
      const first=Object.keys(validation)[0];document.getElementById(first)?.focus();setStatus("Please review the highlighted fields.");return;
    }
    setPending(true);
    try{
      const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
      const result=await response.json();
      if(result.errors)setErrors(result.errors);
      setStatus(result.message);
      if(result.delivery==="draft"){
        setDraft(`mailto:${profile.email}?subject=${encodeURIComponent("Portfolio inquiry — "+data.projectType)}&body=${encodeURIComponent(inquiryText(data))}`);
      }
    }catch{setStatus("The inquiry could not be processed. Please try again or use direct email.");}
    finally{setPending(false);}
  }
  function field(name:"name"|"email"|"phone"|"requirements"|"message",label:string,placeholder:string,type="text",multiline=false){
    return <div className="form-field"><label htmlFor={name}>{label}</label>{multiline?<textarea id={name} name={name} placeholder={placeholder} rows={name==="message"?5:3} maxLength={name==="message"?3000:2000} required={name==="message"} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name]?`${name}-error`:undefined}/>:<input id={name} name={name} type={type} placeholder={placeholder} required={name!=="phone"} maxLength={name==="email"?254:name==="name"?100:24} autoComplete={name==="phone"?"tel":name} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name]?`${name}-error`:undefined}/>}
    {errors[name]&&<span id={`${name}-error`} className="field-error">{errors[name]}</span>}</div>;
  }
  return <form className="inquiry-form" onSubmit={submit} noValidate>
    <div className="form-row">{field("name","Your name","Full name")}{field("email","Email address","you@example.com","email")}</div>
    <div className="form-row">{field("phone","Phone (optional)","+91…","tel")}<div className="form-field"><label htmlFor="projectType">Project type</label><select name="projectType" id="projectType" defaultValue="" required aria-invalid={Boolean(errors.projectType)} aria-describedby={errors.projectType?"projectType-error":undefined}><option value="" disabled>Select a project type</option>{projectTypes.map(type=><option key={type}>{type}</option>)}</select>{errors.projectType&&<span className="field-error" id="projectType-error">{errors.projectType}</span>}</div></div>
    {field("requirements","Project requirements (optional)","What kind of space or support are you looking for?","text",true)}
    {field("message","Your message","Tell me a little about what you have in mind…","text",true)}
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div>
    <button className="button" type="submit" disabled={pending}>{pending?"Preparing…":configured?"Send inquiry":"Prepare email inquiry"}<ArrowUpRight size={19}/></button>
    {!configured&&<p className="small-note">The form prepares an email draft for you to send from your own email app.</p>}
    <p className="form-status" role="status">{status}</p>
    {draft&&<a className="button" href={draft}>Open email draft <Mail size={18}/></a>}
  </form>;
}
