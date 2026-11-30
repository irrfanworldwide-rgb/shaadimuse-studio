import sharp from "sharp";
import {PDFDocument} from "pdf-lib";
import path from "node:path";
import {designs} from "./catalog";
export async function invitation(order,format){
 const design=designs.find(d=>d.slug===order.design),d=JSON.parse(order.details);
 const escape=v=>v.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 function line(value,y,size,italic=false){return '<text x="540" y="'+y+'" text-anchor="middle" fill="'+design.ink+'" font-family="serif" font-style="'+(italic?"italic":"normal")+'" font-size="'+size+'">'+escape(value)+'</text>'}
 const [hour,min]=d.time.split(":");
 const date=new Date(d.date+"T12:00:00Z").toLocaleDateString("en-IN",{dateStyle:"long",timeZone:"UTC"});
 const fit=(s,n)=>Math.min(n,Math.floor(710/Math.max(1,Array.from(s).length)));
 const venue=d.venue.match(/.{1,29}(?:\s|$)|\S{1,29}/gu)||[];
 const text=[line(design.occasion.toUpperCase()+" INVITATION",605,36),line(d.first,795,fit(d.first,106),true),line("&",903,51,true),line(d.second,1040,fit(d.second,106),true),line(date,1170,53),line((Number(hour)%12||12)+":"+min+(Number(hour)>=12?" pm":" am"),1242,46),...venue.map((v,i)=>line(v.trim(),1350+i*56,fit(v,47)))];
 if(order.mode==="sandbox")text.push(line("TEST ORDER · SAMPLE",1540,42));
 const svg=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">'+text.join("")+'</svg>');
 const png=await sharp(path.join(process.cwd(),"private/art",design.slug+".webp")).composite([{input:svg}]).png().toBuffer();
 if(format==="png")return png;
 const pdf=await PDFDocument.create();const page=pdf.addPage([405,720]);page.drawImage(await pdf.embedPng(png),{x:0,y:0,width:405,height:720});return pdf.save();
}
