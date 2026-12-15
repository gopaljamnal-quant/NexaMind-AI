import {validate} from "@/lib/validation";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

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
const {GMAIL_USER:user,GMAIL_APP_PASSWORD:appPassword,ENQUIRY_TO:to}=process.env;
if(!user||!appPassword||!to)return reply("Email is not configured, so your enquiry has NOT been sent.",503);
const text=["name","business","email","phone","industry","service","budget","message"].map(k=>`${k}: ${b[k]||"-"}`).join("\n");
try{
const transporter=nodemailer.createTransport({service:"gmail",auth:{user,pass:appPassword.replace(/\s/g,"")}});
await transporter.sendMail({from:user,to,replyTo:b.email,subject:"New website enquiry",text});
}catch(error){
console.error("Contact email delivery failed:",error instanceof Error?error.message:"Unknown error");
return reply("Your enquiry could not be sent. Please try again later.",502);
}
return reply("Thank you. Your enquiry has been sent.")}
