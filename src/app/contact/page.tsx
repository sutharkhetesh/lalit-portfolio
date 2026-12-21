import type {Metadata} from "next";
import {ArrowUpRight} from "lucide-react";
import {ContactForm} from "@/components/contact-form";
import {profile} from "@/data/profile";
import {deliveryConfigured} from "@/lib/contact";
import {canonical} from "@/lib/site";

export const metadata:Metadata={title:"Contact",description:"Get in touch with Lalit Suthar in Jaipur for interior design inquiries, 3D visualization and professional collaboration.",alternates:canonical("/contact")};
export const dynamic="force-dynamic";
export default function ContactPage(){
  return <section className="container page-intro contact-page"><p className="eyebrow"><span className="dot"/> GET IN TOUCH</p><h1>Let’s make space<br/>for <em>something new.</em></h1><div className="contact-grid">
    <div className="contact-information"><p className="large-copy">Have a space in mind, a creative brief or an opportunity to collaborate? I’d love to hear about it.</p>
      <div><p className="eyebrow">EMAIL</p><a href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={17}/></a></div>
      <div><p className="eyebrow">PHONE</p><a href={`tel:${profile.phoneHref}`}>{profile.phone} <ArrowUpRight size={17}/></a></div>
      <div><p className="eyebrow">WHATSAPP</p><a href={profile.whatsapp} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={17}/></a></div>
      <div><p className="eyebrow">BASED IN</p><p>{profile.location}</p></div>
    </div><ContactForm configured={deliveryConfigured()}/>
  </div></section>;
}
