import {notFound} from 'next/navigation';
import {product,catalog} from '../../../lib/shopify';
import ProductDetail from '../../../components/ProductDetail';
import Link from 'next/link';
import ProductCard from '../../../components/ProductCard';
import Icon from '../../../components/Icon';
import {equipmentCategory} from '../../../lib/equipment';
export const dynamic='force-dynamic';
export async function generateMetadata({params}){const {handle}=await params;try{const p=await product(handle);return p?{title:p.title,description:p.description.slice(0,160),alternates:{canonical:'/products/'+p.handle},openGraph:{images:p.featuredImage?[p.featuredImage.url]:[]}}:{title:'Product not found'};}catch{return {title:'Shop temporarily unavailable'}}}
export default async function ProductPage({params}){const {handle}=await params;let p;try{p=await product(handle)}catch{return <section className="wrap message-page"><h1>Product temporarily unavailable</h1><p>Please try again or contact us for help.</p><Link className="btn primary" href="/shop">Back to shop</Link></section>}if(!p)notFound();const {products}=await catalog();const related=products.filter(x=>x.id!==p.id&&equipmentCategory(x)===equipmentCategory(p)).slice(0,3);return <><ProductDetail key={p.id} product={p}/>{related.length>0&&<section className="wrap club-related"><div className="club-section-head"><h2>Related equipment</h2><Link href="/shop" className="club-text-link">Shop all <Icon name="arrow"/></Link></div><div className="product-grid club-collection">{related.map(x=><ProductCard key={x.id} product={x}/>)}</div></section>}</>}
