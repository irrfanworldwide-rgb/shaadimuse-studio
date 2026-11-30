import Link from "next/link";
import "./globals.css";
import {origin} from "../lib/catalog";
export const metadata={metadataBase:origin?new URL(origin):undefined,title:{default:"ShaadiMuse Studio",template:"%s | ShaadiMuse Studio"}};
const groups=[
 ["Explore",[["Invitation collection","/collection"],["Wording guide","/guide"],["Inside the studio","/studio"]]],
 ["Customer care",[["My orders","/orders"],["Help & FAQs","/help"],["Contact","/contact"],["Digital delivery","/delivery"]]],
 ["Policies",[["Privacy notice","/privacy"],["Terms of use","/terms"],["Cancellations & refunds","/refunds"]]]
];
function Brand(){return <Link className="brand" href="/">ShaadiMuse <em>Studio</em></Link>}
export default function Layout({children}){
 return <html lang="en-IN"><body><a className="skip" href="#main">Skip to content</a>
 <header><Brand/><nav aria-label="Main navigation"><Link href="/collection">Invitations</Link><Link href="/guide">Wording guide</Link><Link href="/studio">Our studio</Link><Link href="/help">Help</Link></nav></header>
 {children}
 <footer className="site-footer"><div><Brand/><p>Digital stationery for Indian weddings<br/>and the celebrations around them.</p></div>
 {groups.map(([name,links])=><div key={name}><h2>{name}</h2>{links.map(([label,path])=><Link key={path} href={path}>{label}</Link>)}</div>)}
 <div className="colophon">© {new Date().getFullYear()} ShaadiMuse Studio. All rights reserved.</div></footer></body></html>
}
