import { DatabaseSync } from "node:sqlite";
import { createHash, randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { designs } from "./catalog";
export const price=199;
const hash=value=>createHash("sha256").update(value).digest("hex");
function db(){
 if(globalThis.studioOrders)return globalThis.studioOrders;
 const dir=process.env.ORDER_DATA_DIR||path.resolve(".orders");
 mkdirSync(dir,{recursive:true});
 const conn=new DatabaseSync(path.join(dir,"orders.sqlite"));
 conn.exec("PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY, owner TEXT NOT NULL, design TEXT NOT NULL, details TEXT NOT NULL, gateway TEXT, state TEXT NOT NULL, mode TEXT NOT NULL, created INTEGER NOT NULL);");
 globalThis.studioOrders=conn;return conn;
}
export function config(){
 const mode=process.env.UPI_MODE||"disabled";
 const base=process.env.UPI_GATEWAY_URL||"",site=process.env.NEXT_PUBLIC_SITE_URL||"";
 const key=process.env.UPI_API_KEY||"",secret=process.env.UPI_API_SECRET||"";
 const validMode=(mode==="sandbox"&&key.startsWith("test_key_"))||(mode==="live"&&!key.startsWith("test_"));
 return {mode,base:base.replace(/\/$/,""),site:site.replace(/\/$/,""),key,secret,ready:!!(validMode&&key&&secret&&base.startsWith("https://")&&site.startsWith("https://"))};
}
export function clean(input){
 if(!input||!designs.some(d=>d.slug===input.design))return null;
 const d=input.details||{},out={};
 for(const [field,max] of [["first",30],["second",30],["date",10],["time",5],["venue",65]]){
  if(typeof d[field]!=="string"||!d[field].trim()||d[field].length>max||/[\u0000-\u001f]/.test(d[field]))return null;
  out[field]=d[field].trim();
 }
 if(!/^\d{4}-\d{2}-\d{2}$/.test(out.date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(out.time))return null;
 const date=new Date(out.date+"T12:00:00Z");
 if(!Number.isFinite(+date)||date.toISOString().slice(0,10)!==out.date)return null;
 return out;
}
async function api(endpoint,method="GET",body){
 const c=config();
 const res=await fetch(c.base+"/api/v1/orders"+endpoint,{method,cache:"no-store",signal:AbortSignal.timeout(12000),headers:{"Content-Type":"application/json","Accept":"application/json","X-Api-Key":c.key,"X-Api-Secret":c.secret},body:body?JSON.stringify(body):undefined});
 if(!res.ok)throw Error("Provider unavailable");
 const payload=await res.json();if(!payload.success||!payload.data)throw Error("Invalid provider response");return payload.data;
}
export function getOrder(id){return db().prepare("SELECT * FROM orders WHERE id=?").get(id)}
export function owns(order,token){return order&&typeof token==="string"&&hash(token)===order.owner}
export async function create(design,details){
 const c=config(),id="SM"+randomBytes(10).toString("hex"),token=randomBytes(32).toString("hex");
 db().prepare("INSERT INTO orders VALUES(?,?,?,?,NULL,'pending',?,?)").run(id,hash(token),design,JSON.stringify(details),c.mode,Date.now());
 const remote=await api("","POST",{client_order_id:id,amount:price,redirect_url:c.site+"/orders/"+id});
 if(remote.client_order_id!==id||typeof remote.order_id!=="string"||!remote.payment_url?.startsWith("https://"))throw Error("Unexpected checkout");
 db().prepare("UPDATE orders SET gateway=? WHERE id=?").run(remote.order_id,id);
 return {id,token,url:remote.payment_url};
}
export async function refresh(order){
 if(order.state==="paid"||!order.gateway)return order;
 const c=config();if(!c.ready||order.mode!==c.mode)throw Error("Unavailable");
 const p=await api("/"+encodeURIComponent(order.gateway));
 if(p.order_id!==order.gateway||p.client_order_id!==order.id||Number(p.amount)!==price||p.currency!=="INR"||p.environment!==order.mode||p.test!==(order.mode==="sandbox"))throw Error("Order mismatch");
 const status=String(p.status).toLowerCase();
 if(["paid","expired","under_review","failed","pending"].includes(status))
  db().prepare("UPDATE orders SET state=? WHERE id=? AND state!='paid'").run(status,order.id);
 return getOrder(order.id);
}
export const json=(value,status=200)=>Response.json(value,{status,headers:{"Cache-Control":"private, no-store"}});
