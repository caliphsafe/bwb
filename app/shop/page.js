import {catalog} from '../../lib/shopify';
import ShopGrid from '../../components/ShopGrid';
export const metadata={title:'Shop boxing gloves',alternates:{canonical:'/shop'}};
export const dynamic='force-dynamic';
export default async function Shop({searchParams}){const {products,status}=await catalog();const params=await searchParams;return <><div className="page-hero shop-hero"><div className="wrap"><h1>Shop boxing gloves</h1><p>Explore the Body Work Boxing collection.</p></div></div><section className="wrap shop-content"><ShopGrid products={products} status={status} query={typeof params.q==='string'?params.q:''}/></section></>}
