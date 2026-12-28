import {notFound} from 'next/navigation';
import {product} from '../../../lib/shopify';
import ProductDetail from '../../../components/ProductDetail';
import Link from 'next/link';
export const dynamic='force-dynamic';
export async function generateMetadata({params}){const {handle}=await params;try{const p=await product(handle);return p?{title:p.title,description:p.description.slice(0,160),alternates:{canonical:'/products/'+p.handle},openGraph:{images:p.featuredImage?[p.featuredImage.url]:[]}}:{title:'Product not found'};}catch{return {title:'Shop temporarily unavailable'}}}
export default async function ProductPage({params}){const {handle}=await params;let p;try{p=await product(handle)}catch{return <section className="wrap message-page"><h1>Product temporarily unavailable</h1><p>Please try again or contact us for help.</p><Link className="btn primary" href="/shop">Back to shop</Link></section>}if(!p)notFound();return <ProductDetail product={p}/>}
