"use client";
import Link from "next/link";import {useState,FormEvent} from "react";
import {options} from "@/lib/validation";
export default function ContactForm({service}:{service:string}){const [msg,set]=useState("");const [busy,setBusy]=useState(false);
async function send(e:FormEvent<HTMLFormElement>){e.preventDefault();const f=e.currentTarget;setBusy(true);set("");
try{const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(f)))});const d=await r.json();set(d.message);if(r.ok)f.reset()}catch{set("Your enquiry was not sent. Check your connection and try again.")}setBusy(false)}
const input=(n:string,label:string,type="text",req=true)=><label>{label}<input className="field" name={n} type={type} required={req} maxLength={150}/></label>;
const select=(n:keyof typeof options,label:string,req=true,d="")=><label>{label}<select className="field" name={n} required={req} defaultValue={options[n].includes(d)?d:""}><option value="">Select</option>{options[n].map(o=><option key={o}>{o}</option>)}</select></label>;
return <form onSubmit={send} className="grid max-w-2xl gap-4">{input("name","Full name")}{input("business","Business name")}{input("email","Business email","email")}{input("phone","Telephone (optional)","tel",false)}{select("industry","Industry")}{select("service","Service interested in",true,service)}{select("budget","Estimated budget (optional)",false)}
<label>Message<textarea className="field" name="message" rows={5} required minLength={10} maxLength={3000}/></label>
<input name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
<label className="flex gap-2"><input type="checkbox" name="consent" required/><span>I have read the <Link className="underline" href="/privacy-policy">privacy notice</Link>.</span></label>
<button className="btn" disabled={busy}>{busy?"Sending…":"Send enquiry"}</button><p role="status" className="font-bold">{msg}</p></form>}
