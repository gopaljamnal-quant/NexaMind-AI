import {notFound} from "next/navigation";import {articles} from "@/lib/content";import {Head,Cta,meta} from "@/components/ui";
type P={params:Promise<{slug:string}>};const find=async(p:P["params"])=>{const {slug}=await p;return articles.find(a=>a.slug===slug)};
export const generateStaticParams=()=>articles.map(({slug})=>({slug}));
export async function generateMetadata({params}:P){const a=await find(params);return a?{...meta(a.title,a.excerpt,`/insights/${a.slug}`),robots:{index:false}}:{}}
export default async function Page({params}:P){const a=await find(params);if(!a)notFound();return <><Head title={a.title} text="Draft. 1 min read. Publication date to be confirmed."/><article className="wrap max-w-3xl">{a.body.map(p=><p className="mb-4" key={p}>{p}.</p>)}</article><Cta/></>}
