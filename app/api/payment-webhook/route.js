import {createHmac,timingSafeEqual} from "node:crypto";
import {getOrder,refresh,json} from "../../../lib/orders";
export async function POST(req){
 const secret=process.env.UPI_WEBHOOK_SECRET;
 const header=/^t=(\d+),v1=([0-9a-f]{64})$/.exec(req.headers.get("x-signature")||"");
 if(!secret||!header||Math.abs(Date.now()/1000-Number(header[1]))>300)return json({},403);
 const raw=await req.text();
 const digest=createHmac("sha256",secret).update(header[1]+".").update(raw).digest();
 if(!timingSafeEqual(digest,Buffer.from(header[2],"hex")))return json({},403);
 let event;try{event=JSON.parse(raw)}catch{return json({},400)}
 const payload=event.data?.order||event.data||event.order||event;
 if(event.event==="order.paid"){
  const order=getOrder(payload.client_order_id||"");
  if(order){try{await refresh(order)}catch{return json({},503)}}
 }
 return json({received:true});
}
