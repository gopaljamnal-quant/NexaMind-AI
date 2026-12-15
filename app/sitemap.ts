import {site,services} from "@/lib/content";
export default function sitemap(){return ["","/about","/services","/solutions","/industries","/pricing","/contact","/insights","/privacy-policy","/terms",...services.map(s=>`/services/${s.slug}`)].map(p=>({url:site.url+p}))}
