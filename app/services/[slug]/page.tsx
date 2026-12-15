import {notFound} from "next/navigation";import {services} from "@/lib/content";import {Head,Faq,Cta,meta} from "@/components/ui";
type P={params:Promise<{slug:string}>};const find=async(p:P["params"])=>{const {slug}=await p;return services.find(s=>s.slug===slug)};
export const generateStaticParams=()=>services.map(({slug})=>({slug}));
export async function generateMetadata({params}:P){const s=await find(params);return s?meta(s.title,s.problem+" "+s.benefit,`/services/${s.slug}`):{}}
const form:Record<string,string>={"ai-automation":"AI Automation","ai-assistants":"AI Assistant",cloud:"Cloud Solutions","data-engineering":"Data Engineering","business-intelligence":"Business Intelligence","managed-services":"Managed Services"};
export default async function Page({params}:P){const s=await find(params);if(!s)notFound();const list=(t:string,x:string[])=><><h2 className="mt-8">{t}</h2><ul className="list">{x.map(i=><li key={i}>{i}</li>)}</ul></>;
return <><Head title={s.title} text={s.problem}/><div className="wrap max-w-3xl">{list("What we deliver",s.deliver)}<h2 className="mt-8">Business benefits</h2><p>{s.benefit}</p><h2 className="mt-8">Technologies</h2><p>{s.tech}</p>{list("Typical project examples",s.examples)}<h2 className="mt-8">Questions</h2><Faq q={s.q} a={s.a}/></div><Cta service={form[s.slug]}/></>}
