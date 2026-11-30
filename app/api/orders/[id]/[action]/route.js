import {cookies} from "next/headers";
import {json,getOrder,owns,refresh} from "../../../../../lib/orders";
import {invitation} from "../../../../../lib/invitation";
export const dynamic="force-dynamic";
export async function GET(req,{params}){
 const {id,action}=await params;
 if(!/^SM[a-f0-9]{20}$/.test(id))return json({},404);
 const order=getOrder(id);
 if(!owns(order,(await cookies()).get("sm_"+id)?.value))return json({},403);
 if(action==="status"){try{const o=await refresh(order);return json({state:o.state,mode:o.mode})}catch{return json({error:"Payment confirmation is temporarily unavailable."},503)}}
 if(!["png","pdf"].includes(action))return json({},404);
 if(order.state!=="paid")return json({},402);
 const bytes=await invitation(order,action);
 return new Response(bytes,{headers:{"Content-Type":action==="png"?"image/png":"application/pdf","Content-Disposition":'attachment; filename="'+order.design+'-'+id+'.'+action+'"',"Cache-Control":"private, no-store"}});
}
