import {catalog} from '../lib/shopify';
import {programs,articles} from '../lib/content';
export const dynamic='force-dynamic';
export default async function sitemap(){const site=(process.env.NEXT_PUBLIC_SITE_URL||'https://www.bodyworkboxing.net').replace(/\/$/,'');const {products}=await catalog();return ['', '/shop','/gym','/about','/contact','/faqs','/articles',...programs.map(p=>'/'+p.slug),...articles.map(a=>'/articles/'+a.slug),...products.map(p=>'/products/'+p.handle)].map(path=>({url:site+path}))}
