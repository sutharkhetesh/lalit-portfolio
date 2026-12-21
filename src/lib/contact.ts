export const projectTypes=["Residential interior","Workspace","3D visualization","Technical drafting","Employment / collaboration","Other"] as const;
export type Inquiry={name:string;email:string;phone:string;projectType:string;requirements:string;message:string;website:string};
export type InquiryErrors=Partial<Record<keyof Inquiry,string>>;
export function validateInquiry(value:unknown):{data:Inquiry;errors:InquiryErrors}{
  const input=value && typeof value==="object"?value as Record<string,unknown>:{};
  const field=(name:keyof Inquiry)=>typeof input[name]==="string"?input[name].trim():"";
  const data:Inquiry={name:field("name"),email:field("email"),phone:field("phone"),projectType:field("projectType"),requirements:field("requirements"),message:field("message"),website:field("website")};
  const errors:InquiryErrors={};
  if(data.name.length<2 || data.name.length>100)errors.name="Enter a name between 2 and 100 characters.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)||data.email.length>254)errors.email="Enter a valid email address.";
  if(data.phone && !/^[+\d\s().-]{7,24}$/.test(data.phone))errors.phone="Enter a valid phone number.";
  if(!projectTypes.some(type=>type===data.projectType))errors.projectType="Choose a project type.";
  if(data.requirements.length>2000)errors.requirements="Keep requirements below 2,000 characters.";
  if(data.message.length<10 || data.message.length>3000)errors.message="Enter a message between 10 and 3,000 characters.";
  if(data.website)errors.website="Unable to process the inquiry.";
  return {data,errors};
}
export function inquiryText(data:Inquiry){
  return `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "Not supplied"}\nProject type: ${data.projectType}\nRequirements: ${data.requirements || "Not supplied"}\n\n${data.message}`;
}
export function deliveryConfigured(){return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);}
