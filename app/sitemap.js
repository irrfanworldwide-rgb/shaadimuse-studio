import {designs,origin} from "../lib/catalog";
export default function sitemap(){return origin?["/",...designs.map(d=>"/designs/"+d.slug)].map(p=>({url:origin+p})):[]}