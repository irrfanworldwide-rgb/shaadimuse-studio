"use client";
import {useEffect,useState,useRef} from "react";
export default function Checkout({design,details}){
 const [config,setConfig]=useState(null),[message,setMessage]=useState(""),[busy,setBusy]=useState(false);
 const locked=useRef(false);
 useEffect(()=>{fetch("/api/orders").then(r=>r.json()).then(setConfig).catch(()=>setMessage("Checkout status unavailable. Refresh to retry."))},[]);
 async function order(){
  if(locked.current)return;
  locked.current=true;setBusy(true);setMessage("");
  try{
   const response=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({design,details})});
   const result=await response.json();
   if(!response.ok)throw Error(result.error||"Checkout unavailable.");
   location.assign(result.url);
  }catch(e){setMessage(e.message);locked.current=false;setBusy(false)}
 }
 return <div className="checkout"><strong>Personalised PNG + PDF · ₹199</strong><p>Check the names and venue above before placing your order.</p>
 <button disabled={!config?.ready||busy} type="button" onClick={order}>{busy?"Opening checkout…":config?.mode==="sandbox"?"Try sandbox checkout":"Order invitation · ₹199"}</button>
 <p role="status">{message||(!config?"Checking checkout availability…":!config.ready?"Live orders open once the studio connects its merchant gateway.":config.mode==="sandbox"?"Sandbox · test payments only.":"UPI payment · downloads unlock after verification.")}</p></div>
}
