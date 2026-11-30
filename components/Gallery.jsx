"use client";
import {useState} from "react";
import Link from "next/link";
import {designs} from "../lib/catalog";
import Card from "./Card";
export default function Gallery(){const [filter,setFilter]=useState("All");return <section id="collection"><p className="eyebrow">The invitation atelier</p><h2>Find your invitation</h2><div className="filters" aria-label="Filter by occasion">{["All",...new Set(designs.map(d=>d.occasion))].map(o=><button key={o} aria-pressed={o===filter} onClick={()=>setFilter(o)}>{o}</button>)}</div><div className="grid">{designs.filter(d=>filter==="All"||d.occasion===filter).map(d=><Link className="product" key={d.slug} href={"/designs/"+d.slug}><div className="mat"><Card design={d}/></div><small>{d.occasion}</small><h3>{d.name}</h3><span>Personalise invitation ›</span></Link>)}</div></section>}