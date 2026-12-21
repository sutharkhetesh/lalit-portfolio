import {NextRequest,NextResponse} from "next/server";
import {profile} from "@/data/profile";
import {deliveryConfigured,inquiryText,validateInquiry} from "@/lib/contact";

const attempts=new Map<string,{count:number;expires:number}>();
function rateLimited(key:string){
  const now=Date.now();
  for(const [id,record] of attempts){if(record.expires<now)attempts.delete(id);}
  const record=attempts.get(key);
  if(record){record.count++;return record.count>5;}
  if(attempts.size>5000)return true;
  attempts.set(key,{count:1,expires:now+600_000});return false;
}

export async function POST(request:NextRequest){
  const fetchSite=request.headers.get("sec-fetch-site");
  const origin=request.headers.get("origin");
  const allowedOrigins=[request.nextUrl.origin,process.env.SITE_URL];
  const host=request.headers.get("host");
  if(host){
    allowedOrigins.push(`http://${host}`,`https://${host}`);
  }
  if(fetchSite === "cross-site" || (origin && fetchSite !== "same-origin" && !allowedOrigins.includes(origin))){
    return NextResponse.json({message:"Please submit the inquiry from this website."},{status:403});
  }
  let body:unknown;
  try{
    const raw=await request.text();
    if(raw.length>16000)return NextResponse.json({message:"Inquiry is too large."},{status:413});
    body=JSON.parse(raw);
  }catch{return NextResponse.json({message:"Invalid inquiry."},{status:400});}
  const {data,errors}=validateInquiry(body);
  if(Object.keys(errors).length)return NextResponse.json({errors,message:"Review the highlighted fields."},{status:400});
  const key=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if(rateLimited(key))return NextResponse.json({message:"Too many attempts. Please try again later or use direct email."},{status:429});
  if(!deliveryConfigured())return NextResponse.json({message:"Your inquiry is ready to send from your email app.",delivery:"draft"},{status:200});
  try{
    const result=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:process.env.CONTACT_FROM_EMAIL,to:[process.env.CONTACT_TO_EMAIL||profile.email],reply_to:data.email,subject:`Portfolio inquiry — ${data.projectType}`,text:inquiryText(data)}),signal:AbortSignal.timeout(12000)});
    if(!result.ok)return NextResponse.json({message:"Email delivery is temporarily unavailable. Please use direct email or WhatsApp."},{status:502});
    return NextResponse.json({message:"Your inquiry was sent successfully.",delivery:"sent"});
  }catch{return NextResponse.json({message:"Email delivery is temporarily unavailable. Please use direct email or WhatsApp."},{status:503});}
}
