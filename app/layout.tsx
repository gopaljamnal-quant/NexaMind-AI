import "@fontsource-variable/manrope";import "./globals.css";
import Link from "next/link";import Header,{Logo} from "@/components/Header";import {site,services} from "@/lib/content";
export const metadata={icons:{icon:"/icon.svg"},metadataBase:new URL(site.url),title:{default:"AI Automation and Cloud Consultancy in Bradford and Leeds | NexaMindi AI",template:"%s | NexaMindi AI"},description:"Practical cloud, AI, data and automation consultancy for SMEs in Bradford, Leeds, West Yorkshire and across the UK."};
const ld={"@context":"https://schema.org","@type":"ProfessionalService",name:site.name,url:site.url,areaServed:["Bradford","Leeds","West Yorkshire","United Kingdom"]};
export default function Layout({children}:{children:React.ReactNode}){const col=(t:string,items:string[][])=><nav aria-label={t}><p className="mb-2 font-bold">{t}</p>{items.map(([n,h])=><p key={n}><Link href={h}>{n}</Link></p>)}</nav>;
return <html lang="en-GB"><body><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Header booking={site.booking}/><main id="main">{children}</main>
<footer className="bg-navy text-slate-200"><div className="wrap grid3"><div><Logo/><p>{site.tag}</p><p className="mt-3">Bradford, Leeds, West Yorkshire, United Kingdom</p>{site.email&&<p><a href={`mailto:${site.email}`}>{site.email}</a></p>}{site.linkedin&&<a href={site.linkedin}>LinkedIn</a>}</div>
{col("Company",["About","Services","Solutions","Industries","Contact"].map(n=>[n,"/"+n.toLowerCase()]))}
{col("Services",services.map(s=>[s.title,`/services/${s.slug}`]))}
{col("Resources",[["Insights","/insights"],["FAQs","/pricing#faqs"],["Privacy Policy","/privacy-policy"],["Terms and Conditions","/terms"]])}</div></footer>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/></body></html>}
