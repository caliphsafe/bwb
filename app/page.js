import Link from 'next/link';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import {catalog} from '../lib/shopify';
import {money} from '../lib/commerce';
import {programs} from '../lib/content';
export const dynamic='force-dynamic';
function Stars(){return <svg viewBox="0 0 180 100" aria-hidden="true" className="poster-stars"><defs><pattern id="star-grid" width="36" height="34" patternUnits="userSpaceOnUse"><path d="M18 2l4 10 11 1-8 7 3 11-10-6-10 6 3-11-8-7 11-1z" fill="currentColor"/></pattern></defs><rect width="180" height="100" fill="url(#star-grid)"/></svg>}
export default async function Home(){
 const {products,status}=await catalog();
 const featured=products.find(p=>p.availableForSale)||products[0];
 const photo=featured?.featuredImage||featured?.images?.nodes?.[0];
 const destination=featured?'/products/'+featured.handle:'/shop';
 return <div className="fight-night">
 <section className="poster-hero">
 <div className="poster-backdrop" aria-hidden="true"><Stars/><div className="poster-stripes"/><div className="poster-ropes"><i/><i/><i/></div></div>
 <div className="poster-top"><span>Body Work Boxing</span><span>Plymouth, MA</span></div>
 <h1 className="poster-title"><span>Boxing</span><span>gloves</span></h1>
 <Link className="poster-product" href={destination} aria-label="Explore boxing gloves"><div className="poster-product-image"><img src={photo?.url||'/images/gloves.webp'} alt={photo?.altText||'Body Work Boxing gloves'} fetchPriority="high"/></div><div className="poster-product-label"><span>{featured?.title||'Boxing gloves'}</span>{featured&&!featured.preview&&<strong>{money(featured.priceRange.minVariantPrice)}</strong>}<Icon name="arrow" size={25}/></div></Link>
 <div className="poster-bottom"><Link href="/shop" className="poster-cta">Shop gloves <Icon name="arrow" size={26}/></Link><span className="poster-origin">Established 2019</span></div>
 </section>
 {products.length>1&&<section className="wrap fight-collection"><div className="section-heading"><h2>Shop the collection</h2><Link href="/shop" className="link-arrow">View all <Icon name="arrow"/></Link></div><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>}
 <section className="corner-guide"><div className="corner-guide-title"><h2>Find your<br/>gloves.</h2><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3 62 36 97 37 69 59 79 94 50 74 21 94 31 59 3 37 38 36Z" fill="none" stroke="currentColor" strokeWidth="2"/></svg></div><div className="corner-guide-body"><details open><summary>Glove weight</summary><p>Gloves are measured in ounces. Ask your coach which weight is appropriate for your training.</p></details><details><summary>Fit and closure</summary><p>Consider your hand wraps, wrist fit and whether you prefer lace-up or hook-and-loop gloves.</p></details><details><summary>Bag work or sparring?</summary><p>Check with your coach about the right glove for each type of training and your gym's sparring requirements.</p></details><Link href="/contact" className="link-arrow">Ask a coach <Icon name="arrow"/></Link></div></section>
 <section className="ringside"><div className="ringside-photo"><img src="/images/adults.webp" alt="Adult boxing class at Body Work Boxing" loading="lazy"/><div className="ringside-photo-mark" aria-hidden="true"><i/><i/><i/></div></div><div className="ringside-story"><h2>Inside<br/>the ring.</h2><p>Body Work Boxing opened in Plymouth in 2019. Founder Jon Chick brings more than two decades of boxing experience to the gym.</p><Link className="btn outline-light" href="/about">Our story <Icon name="arrow"/></Link><img src="/images/jon.webp" alt="Founder and coach Jon Chick" loading="lazy"/></div></section>
 <section className="training-poster"><div className="training-poster-heading"><h2>Train in Plymouth.</h2><Link href="/gym" className="link-arrow">Schedule and pricing <Icon name="arrow"/></Link></div><div className="training-poster-grid">{programs.map(p=><Link href={'/'+p.slug} key={p.slug} className="training-poster-card"><img src={p.image} alt={p.alt} loading="lazy"/><div><h3>{p.title}</h3><Icon name="arrow" size={24}/></div></Link>)}</div></section>
 </div>
}