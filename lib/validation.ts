export const options={industry:["Accountancy and Financial Services","Recruitment and HR","Property Management","Manufacturing and Logistics","Professional Services","Retail and E-commerce","Other"],service:["AI Automation","AI Assistant","Document Processing","Cloud Solutions","Data Engineering","Business Intelligence","Managed Services","Other"],budget:["Under £500","£500–£1,500","£1,500–£3,000","£3,000–£5,000","£5,000+","Not sure"]};
export function validate(b:Record<string,unknown>){const s=(k:string)=>String(b?.[k]??"").trim();
if(!s("name")||!s("business")||!s("message"))return "Complete your name, business name and message.";
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s("email")))return "Enter a valid email address.";
if(!options.industry.includes(s("industry"))||!options.service.includes(s("service")))return "Choose an industry and a service.";
if(s("budget")&&!options.budget.includes(s("budget")))return "Choose a listed budget.";
if(s("consent")!=="on")return "Acknowledge the privacy notice.";
if(Object.values(b).some(v=>String(v).length>3000))return "One of the fields is too long.";return ""}
