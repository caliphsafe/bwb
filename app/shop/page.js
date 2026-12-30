import {catalog} from '../../lib/shopify';
import ShopGrid from '../../components/ShopGrid';
export const metadata={title:'Shop boxing equipment',alternates:{canonical:'/shop'}};
export const dynamic='force-dynamic';
export default async function Shop({searchParams}){const {products,status}=await catalog();const params=await searchParams;return <><div className="rack-sign"><h1>Boxing equipment</h1><div className="rack-sign-stripes" aria-hidden="true"><i/><i/><i/></div></div><section className="wrap shop-content"><ShopGrid key={String(params.category||'all')+String(params.q||'')} products={products} status={status} query={typeof params.q==='string'?params.q:''} initialCategory={typeof params.category==='string'?params.category:'all'}/></section></>}