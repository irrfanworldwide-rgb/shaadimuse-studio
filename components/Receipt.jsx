"use client";
import {useCallback,useEffect,useState} from "react";
import Link from "next/link";
export default function Receipt({id}){
 const [order,setOrder]=useState(null),[msg,notify]=useState("Checking your payment…");
 const base="/api/orders/"+encodeURIComponent(id)+"/";
 const check=useCallback(async()=>{
  try{const r=await fetch(base+"status",{cache:"no-store"});if(!r.ok)throw Error(r.status===403?"Open this order in the same browser you used at checkout.":"Payment confirmation is unavailable. Try again shortly.");
   const o=await r.json();setOrder(o);notify(({pending:"Awaiting payment confirmation.",under_review:"Your payment is under review.",paid:"Your personalised files are ready.",expired:"The payment window has expired.",failed:"Payment was unsuccessful."})[o.state]||"Checking payment.");
  }catch(e){notify(e.message)}
 },[base]);
 useEffect(()=>{void check()},[check]);
 useEffect(()=>{if(!order||!["pending","under_review"].includes(order.state))return;const timer=setInterval(check,12000);return ()=>clearInterval(timer)},[check,order]);
 return <main id="main" className="reading"><p className="eyebrow">Order receipt</p><h1>Your invitation</h1><p>Order {id}</p>{order?.mode==="sandbox"&&<p>Sandbox test order</p>}<p role="status">{msg}</p>{order?.state==="paid"?<div className="downloads"><a className="cta" href={base+"png"}>Download PNG</a><a className="cta" href={base+"pdf"}>Download PDF</a></div>:<button onClick={check}>Check payment status</button>}<p>Keep this receipt in the browser used for checkout. For delivery help, include the order number when contacting the studio.</p><Link href="/contact">Contact the studio</Link></main>
}
