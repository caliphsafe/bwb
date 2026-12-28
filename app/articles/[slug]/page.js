import {notFound} from 'next/navigation';
import Link from 'next/link';
import {articles} from '../../../lib/content';
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}){const {slug}=await params;const a=articles.find(x=>x.slug===slug);return a?{title:a.title,description:a.intro,alternates:{canonical:'/articles/'+slug}}:{}}
export default async function Article({params}){const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)notFound();return <article className="wrap article"><Link className="back-link" href="/articles">All articles</Link><h1>{a.title}</h1><p className="intro">{a.intro}</p><img src={a.image} alt="Body Work Boxing"/>{a.body.map(t=><p key={t}>{t}</p>)}<Link href="/gym" className="btn primary">View training programs</Link></article>}
