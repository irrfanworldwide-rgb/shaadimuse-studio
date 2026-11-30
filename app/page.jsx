import Link from "next/link";
import Gallery from "../components/Gallery";
import Card from "../components/Card";
import {designs,metadata as seo} from "../lib/catalog";
export const metadata=seo("Personalised Indian wedding invitations","Explore six digital invitation designs for weddings, Nikah, Haldi, Mehndi and engagements. Preview each card with your own celebration details.","/");
export default function Home(){return <main id="main"><section className="hero"><div className="intro"><p className="eyebrow">Indian wedding stationery</p><h1>It begins with<br/><em>an invitation.</em></h1><p>From the first Haldi to the wedding day, find a card that feels like your celebration.</p><Link className="cta" href="#collection">Explore invitations</Link></div><div className="stack" aria-hidden="true"><div><Card design={designs[1]}/></div><div><Card design={designs[0]}/></div></div></section><Gallery/></main>}