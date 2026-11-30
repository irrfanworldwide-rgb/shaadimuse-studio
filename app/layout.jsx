import Link from "next/link";
import "./globals.css";
import {origin} from "../lib/catalog";
export const metadata={metadataBase:origin?new URL(origin):undefined,title:{default:"ShaadiMuse Studio",template:"%s | ShaadiMuse Studio"}};
export default function Layout({children}){return <html lang="en-IN"><body><a className="skip" href="#main">Skip to content</a><header><Link className="brand" href="/">ShaadiMuse <em>Studio</em></Link><Link href="/#collection">The collection</Link></header>{children}<footer><Link className="brand" href="/">ShaadiMuse <em>Studio</em></Link><span>Indian wedding stationery</span></footer></body></html>}