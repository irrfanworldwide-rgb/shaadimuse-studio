import {NextResponse} from "next/server";
import {clean,config,create,json} from "../../../lib/orders";
export const dynamic="force-dynamic";
export function GET(){const {mode,ready}=config();return json({ready,mode:ready?mode:"disabled"})}
export async function POST(req){
 const c=config();if(!c.ready)return json({error:"Checkout is awaiting merchant activation."},503);
 if(req.headers.get("origin")!==c.site)return json({},403);
 let input;try{input=await req.json()}catch{return json({},400)}
 const details=clean(input);if(!details)return json({error:"Check the names, date, time and venue."},400);
 try{
  const order=await create(input.design,details);
  const res=NextResponse.json({url:order.url,id:order.id});
  res.cookies.set("sm_"+order.id,order.token,{httpOnly:true,sameSite:"lax",secure:true,path:"/",maxAge:60*60*24*90});return res;
 }catch{return json({error:"Checkout could not be opened. Please try again."},502)}
}
