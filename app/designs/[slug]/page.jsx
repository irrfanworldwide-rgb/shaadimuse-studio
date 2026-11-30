import {notFound} from "next/navigation";
import {designs,metadata as seo} from "../../../lib/catalog";
import Editor from "../../../components/Editor";
export const dynamicParams=false;
export function generateStaticParams(){return designs.map(({slug})=>({slug}))}
async function findDesign(params){const {slug}=await params;const design=designs.find(d=>d.slug===slug);if(!design)notFound();return design}
export async function generateMetadata({params}){const d=await findDesign(params);return seo(d.name+" · "+d.occasion+" invitation",d.description+" Personalise the names, date, time and venue.","/designs/"+d.slug)}
export default async function Page({params}){return <Editor design={await findDesign(params)}/>}