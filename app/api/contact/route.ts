import {validate} from "@/lib/validation";
const hits=new Map<string,number[]>();
const reply=(message:string,status=200)=>Response.json({message},{status});
export async function POST(req:Request){
const ip=req.headers.get("x-forwarded-for")?.split(",")[0]||"local",now=Date.now(),h=(hits.get(ip)||[]).filter(t=>now-t<600000);
if(h.length>=5)return reply("Too many attempts. Try again in ten minutes.",429);hits.set(ip,[...h,now]);
const raw=await req.text().catch(()=>"");if(raw.length>10000)return reply("Message too large.",413);
let b:Record<string,string>;try{b=JSON.parse(raw)}catch{return reply("Invalid request.",400)}
if(!b||typeof b!=="object")return reply("Invalid request.",400);
if(b.website)return reply("Enquiry not accepted.",400);
const err=validate(b);if(err)return reply(err,400);
const {RESEND_API_KEY:key,ENQUIRY_TO:to,ENQUIRY_FROM:from}=process.env;
if(!key||!to||!from)return reply("Development mode: email is not configured, so your enquiry has NOT been sent.",503);
const text=["name","business","email","phone","industry","service","budget","message"].map(k=>`${k}: ${b[k]||"-"}`).join("\n");
try{const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({from,to,reply_to:b.email,subject:"New website enquiry",text})});if(!r.ok)throw 0}catch{return reply("Your enquiry could not be sent. Please try again later.",502)}
return reply("Thank you. Your enquiry has been sent.")}
