"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import Checkout from "./Checkout";
import Card from "./Card";
import {sample} from "../lib/catalog";
const fields=[["first","First name","text"],["second","Second name","text"],["date","Celebration date","date"],["time","Celebration time","time"],["venue","Venue and city","text"]];
export default function Editor({design}){const [details,setDetails]=useState({...sample});const key="shaadimuse:draft:"+design.slug;
 const [status,announce]=useState("");
 useEffect(()=>{
  try {
   const draft=JSON.parse(localStorage.getItem(key));
   if(draft && fields.every(([name])=>typeof draft[name]==="string")){setDetails(draft);announce("Saved draft loaded.");}
  } catch {announce("Draft storage is unavailable in this browser.");}
 },[key]);
 function save(){try{localStorage.setItem(key,JSON.stringify(details));announce("Draft saved on this device.");}catch{announce("Your browser could not save the draft.");}}
 function remove(){try{localStorage.removeItem(key);setDetails({...sample});announce("Saved draft deleted.");}catch{announce("Your browser could not remove the draft.");}}
 return <main id="main" className="editor"><div className="proof" id="preview" aria-label="Invitation preview"><Card design={design} details={details}/></div><section><Link className="back" href="/collection">‹ All invitations</Link><p className="eyebrow">{design.occasion} stationery</p><h1>{design.name}</h1><p>{design.description}</p><form onSubmit={e=>e.preventDefault()}><h2>Personalise your preview</h2>{fields.map(([key,label,type])=><label key={key}>{label}<input type={type} maxLength={key==="venue"?65:30} value={details[key]} onChange={e=>setDetails({...details,[key]:e.target.value})}/></label>)}<button className="save-draft" type="button" onClick={save}>Save draft on this device</button><button type="button" onClick={remove}>Delete saved draft</button><span role="status">{status}</span><a className="mobile-preview" href="#preview">View my invitation</a></form><Checkout design={design.slug} details={details}/><details><summary>About this preview</summary><p>Try your names and event details in the artwork. Save your draft to return on this device. Use checkout to order your final invitation when payments are enabled.</p><Link href="/delivery">Digital delivery details</Link></details><Link className="back" href="/guide">Read the invitation wording guide</Link></section></main>}