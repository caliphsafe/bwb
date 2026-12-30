import {catalog} from '../../lib/shopify';
import ShopGrid from '../../components/ShopGrid';
export const metadata={title:'Shop boxing equipment',alternates:{canonical:'/shop'}};
export const dynamic='force-dynamic';
export default async function Shop({searchParams}){const {products,status}=await catalog();const params=await searchParams;return <><div className="shop-masthead equipment-masthead"><h1>Equipment<br/>room</h1><img src="/images/brand.png" alt="Body Work Boxing"/></div><section className="wrap shop-content"><ShopGrid key={String(params.category||'all')+String(params.q||'')} products={products} status={status} query={typeof params.q==='string'?params.q:''} initialCategory={typeof params.category==='string'?params.category:'all'}/></section></>}
