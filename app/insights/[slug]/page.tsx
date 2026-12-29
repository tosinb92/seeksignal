import type { Metadata } from "next";
import { notFound } from "next/navigation";
import guides from "../../../lib/buyer-guides.json";
const base = "https://seek-signal.com";
type Props = {params:Promise<{slug:string}>};
export const dynamicParams = false;
export function generateStaticParams(){return guides.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params; const guide=guides.find(g=>g.slug===slug); if(!guide) notFound();
 const path="/insights/"+guide.slug;
 return {title:guide.title,description:guide.description,alternates:{canonical:path},openGraph:{type:"article",title:guide.title,description:guide.description,url:path},twitter:{card:"summary",title:guide.title,description:guide.description}};
}
export default async function Article({params}:Props){
 const {slug}=await params; const guide=guides.find(g=>g.slug===slug); if(!guide) notFound();
 const schema={"@context":"https://schema.org","@type":"Article",headline:guide.title,description:guide.description,author:{"@type":"Organization",name:"SeekSignal",url:base},publisher:{"@type":"Organization",name:"SeekSignal",url:base},mainEntityOfPage:base+"/insights/"+slug};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><article className="guide-article"><a className="guide-read" href="/insights">← All buyer guides</a><p className="guide-kicker">Buyer guide / AI visibility</p><h1>{guide.title}</h1><p className="guide-answer">{guide.answer}</p>{guide.sections.map(s=><section key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</section>)}<section><h2>Sources and further reading</h2><ul>{guide.sources.map(s=><li key={s.url}><a href={s.url}>{s.name}</a></li>)}</ul></section><section className="guide-cta"><h2>Find your next step</h2><p>SeekSignal’s free website snapshot checks observable readiness signals. It is not a guarantee of an AI recommendation.</p><a className="navCta" href={guide.href}>{guide.cta} →</a></section><section><h2>Related guides</h2><ul>{guides.filter(g=>g.slug!==slug).map(g=><li key={g.slug}><a href={"/insights/"+g.slug}>{g.title}</a></li>)}</ul></section></article></>;
}
