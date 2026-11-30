import {origin} from "../lib/catalog";
export default function robots(){return {rules:{userAgent:"*",allow:"/"},...(origin?{sitemap:origin+"/sitemap.xml"}:{})}}