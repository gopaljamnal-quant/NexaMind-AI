"use client";
import Link from "next/link";import {useState} from "react";
const nav=["Home","About","Services","Solutions","Industries","Pricing","Insights","Contact"];
export const Logo=()=><span className="flex items-center gap-2 text-lg font-extrabold"><img src="/icon.svg" alt="" width={32} height={32}/>NexaMindi AI</span>;
export default function Header({booking}:{booking:string}){const [o,set]=useState(false);
return <header className="border-b border-slate-200" onKeyDown={e=>e.key==="Escape"&&set(false)}><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 p-4">
<Link href="/" className="text-navy"><Logo/></Link>
<button className="rounded border px-3 py-2 lg:hidden" aria-expanded={o} aria-controls="menu" onClick={()=>set(!o)}>{o?"Close":"Menu"}</button>
<nav id="menu" aria-label="Main" className={`${o?"flex":"hidden"} w-full flex-col gap-3 lg:flex lg:w-auto lg:flex-row lg:items-center lg:text-sm`}>
{nav.map(n=><Link key={n} onClick={()=>set(false)} href={n==="Home"?"/":`/${n.toLowerCase()}`}>{n}</Link>)}
<a className="btn" href={booking}>Book a Discovery Call</a></nav></div></header>}
