import {pages} from "../lib/pages";
import {designs,origin} from "../lib/catalog";
export default function sitemap(){return origin?["/","/collection",...Object.keys(pages).map(s=>"/"+s),...designs.map(d=>"/designs/"+d.slug)].map(p=>({url:origin+p})):[]}