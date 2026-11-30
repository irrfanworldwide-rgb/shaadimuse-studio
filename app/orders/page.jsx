import {cookies} from "next/headers";
import Link from "next/link";
import {getOrder,owns} from "../../lib/orders";
export const metadata={title:"My orders",robots:{index:false,follow:false}};
export default async function Orders(){
 const saved=(await cookies()).getAll().filter(c=>/^sm_SM[0-9a-f]{20}$/.test(c.name)).map(c=>{const o=getOrder(c.name.slice(3));return owns(o,c.value)?o:null}).filter(Boolean).sort((a,b)=>b.created-a.created);
 return <main id="main" className="reading"><h1>My orders</h1><p>Receipts from this browser appear here.</p>{saved.map(o=><section key={o.id}><Link href={"/orders/"+o.id}>{o.design.replaceAll("-"," ")} · {o.id}</Link></section>)}{!saved.length&&<Link className="cta" href="/collection">Explore invitations</Link>}</main>
}
