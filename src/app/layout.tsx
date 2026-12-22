import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Animations } from "@/components/animations";
import { profile } from "@/data/profile";
import { siteUrl, siteName, canonical } from "@/lib/site";

const editorial=localFont({
  src:[{path:"./fonts/instrument-serif.woff2",weight:"400",style:"normal"},{path:"./fonts/instrument-serif-italic.woff2",weight:"400",style:"italic"}],
  variable:"--font-instrument",display:"swap",adjustFontFallback:"Times New Roman",
});
const sans=localFont({src:"./fonts/manrope.woff2",weight:"200 800",variable:"--font-manrope",display:"swap"});

export const metadata: Metadata = {
  metadataBase: siteUrl || new URL("http://localhost:3000"),
  title:{default:siteName,template:"%s | Lalit Suthar"},
  description:"Interior design and architectural visualization portfolio by Lalit Suthar, a freelance interior designer based in Jaipur, Rajasthan.",
  alternates:canonical("/"),
  openGraph:{title:siteName,description:"Thoughtful interior design and architectural visualization from Jaipur, India.",type:"website",images:[{url:"/images/projects/ivory-living.webp",width:1254,height:1254,alt:"Warm ivory living room visualization"}]},
  twitter:{card:"summary_large_image"},
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  const person = {"@context":"https://schema.org","@type":"Person",name:profile.name,jobTitle:profile.title,email:profile.email,telephone:profile.phone,homeLocation:{"@type":"Place",name:profile.location},...(siteUrl ? {url:siteUrl.href}:{}),knowsAbout:["Interior design","Space planning","Architectural visualization","3D modeling"]};
  return <html lang="en" className={`${editorial.variable} ${sans.variable}`}><body id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header/>
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer/>
    <Animations/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person)}}/>
  </body></html>;
}
