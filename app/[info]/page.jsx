import Link from "next/link";
import {notFound} from "next/navigation";
import {pages} from "../../lib/pages";
import {metadata as seo} from "../../lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map(info => ({info}));
async function getPage(params) {
  const {info} = await params;
  if (!Object.hasOwn(pages, info)) notFound();
  return {info, page: pages[info]};
}
export async function generateMetadata({params}) {
  const {info, page} = await getPage(params);
  return seo(page.title, page.intro, "/" + info);
}
export default async function Information({params}) {
  const {info, page} = await getPage(params);
  return <main id="main" className="reading"><nav aria-label="Breadcrumb"><Link href="/">Home</Link> / {page.title}</nav><h1>{page.title}</h1><p className="lede">{page.intro}</p>
    {info==="studio" && <div className="swatches">{["royal-maroon","ivory-florals","emerald-nikah"].map(s=><Link key={s} href={"/designs/"+s}><img src={"/art/"+s+".webp"} alt={s.replaceAll("-"," ")+" stationery"}/></Link>)}</div>}
    {page.sections.map(([heading,body])=>info==="help"?<details key={heading}><summary>{heading}</summary><p>{body}</p></details>:<section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
    {info==="contact"?<a className="cta" href="https://www.pinterest.com/shaadimusestudio/">Visit ShaadiMuse on Pinterest</a>:<Link className="back" href={["studio","guide"].includes(info)?"/collection":"/contact"}>{["studio","guide"].includes(info)?"Explore invitations":"Contact the studio"}</Link>}
  </main>;
}
