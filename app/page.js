import Link from 'next/link';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import {catalog} from '../lib/shopify';
import {money} from '../lib/commerce';
export const dynamic='force-dynamic';
export default async function Home(){
 const {products,status}=await catalog();
 const featured=products.find(p=>p.availableForSale)||products[0];
 const photo=featured?.featuredImage||featured?.images?.nodes?.[0];
 const destination=featured?'/products/'+featured.handle:'/shop';
 return <div className="fight-home">
 <section className="fight-hero">
 <div className="fight-headline"><h1>Boxing<br/>gloves<span>.</span></h1><div className="fight-intro"><p>From Body Work Boxing in Plymouth, Massachusetts.</p><Link className="btn primary" href={destination}>Explore gloves <Icon name="arrow"/></Link></div></div>
 <div className="fight-stage"><div className="ring-lines" aria-hidden="true"><i/><i/><i/></div><div className="fight-stage-photo"><img src={photo?.url||'/images/gloves.webp'} alt={photo?.altText||'Body Work Boxing gloves'} fetchPriority="high"/></div><div className="fight-stage-caption"><div><strong>{featured?.title||'Body Work Boxing'}</strong>{featured&&!featured.preview&&<p>{money(featured.priceRange.minVariantPrice)}</p>}</div><Link href={destination} aria-label="View boxing gloves"><Icon name="arrow" size={28}/></Link></div></div>
 </section>
 {products.length>1&&<section className="wrap fight-collection"><div className="section-heading"><h2>Shop the collection</h2><Link href="/shop" className="link-arrow">View all <Icon name="arrow"/></Link></div><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>}
 <section className="fight-guide wrap"><h2>Find your gloves.</h2><div><h3>Glove weight</h3><p>Gloves are measured in ounces. Ask your coach which weight is appropriate for your training.</p></div><div><h3>Fit and closure</h3><p>Consider your hand wraps, wrist fit and whether you prefer lace-up or hook-and-loop gloves.</p><Link className="link-arrow" href="/contact">Ask a coach <Icon name="arrow"/></Link></div></section>
 <section className="fight-documentary"><img src="/images/adults.webp" alt="Boxers training at Body Work Boxing" loading="lazy"/><div className="fight-documentary-copy"><h2>Inside<br/>the ring.</h2><p>Body Work Boxing has been part of the Plymouth boxing community since 2019.</p><Link className="btn outline-light" href="/about">Meet Body Work Boxing <Icon name="arrow"/></Link></div></section>
 <section className="fight-training wrap"><div className="fight-training-intro"><h2>Train in<br/>Plymouth.</h2><p>102 Hedges Pond Road<br/>Plymouth, MA 02360</p><Link className="link-arrow" href="/gym">Schedule and pricing <Icon name="arrow"/></Link></div><div className="fight-programs">{[['Adult boxing','/adult-classes','adults'],['Kids boxing','/kids-classes','kids'],['Private lessons','/private-lessons','private']].map(([title,href,photo])=><Link key={href} href={href}><img src={'/images/'+photo+'.webp'} alt="" loading="lazy"/><h3>{title}</h3><Icon name="arrow" size={24}/></Link>)}</div></section>
 </div>
}