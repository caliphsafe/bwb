import Link from 'next/link';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import RingShowcase from '../components/RingShowcase';
import CornerGuide from '../components/CornerGuide';
import {catalog} from '../lib/shopify';
import {money} from '../lib/commerce';
import {programs} from '../lib/content';
export const dynamic='force-dynamic';
export default async function Home(){
 const {products,status}=await catalog();
 const featured=products.find(p=>p.availableForSale)||products[0];
 const images=featured?.images?.nodes?.length?featured.images.nodes:[featured?.featuredImage||{url:'/images/gloves.webp',altText:'Body Work Boxing gloves'}];
 const destination=featured?'/products/'+featured.handle:'/shop';
 return <div className="arena-home">
 <section className="arena-hero"><div className="arena-flag" aria-hidden="true"><div className="arena-stars">{Array.from({length:30},(_,i)=><Icon name="star" key={i} size={24}/>)}</div><div className="arena-stripes"/></div>
 <div className="arena-heading"><h1>Boxing gloves</h1><Link href="/shop" className="arena-main-cta">Shop gloves <Icon name="arrow" size={24}/></Link></div>
 <RingShowcase images={images} title={featured?.title||'Body Work Boxing gloves'} price={featured&&!featured.preview?money(featured.priceRange.minVariantPrice):null} destination={destination}/>
 <div className="arena-apron"><span>Plymouth, Massachusetts</span><span className="arena-apron-stars" aria-hidden="true"><Icon name="star"/><Icon name="star"/><Icon name="star"/></span><span>Established 2019</span></div>
 </section>
 {products.length>1&&<section className="wrap fight-collection"><div className="section-heading"><h2>Shop the collection</h2><Link href="/shop" className="link-arrow">View all <Icon name="arrow"/></Link></div><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>}
 <CornerGuide/>
 <section className="arena-documentary"><div className="arena-doc-photo"><img src="/images/adults.webp" alt="Adult boxing class at Body Work Boxing" loading="lazy"/><div className="arena-doc-ropes" aria-hidden="true"><i/><i/><i/></div></div><div className="arena-doc-copy"><h2>Inside<br/>the ring.</h2><p>Body Work Boxing opened in Plymouth in 2019. Founder Jon Chick brings more than two decades of boxing experience to the gym.</p><Link className="btn outline-light" href="/about">Our story <Icon name="arrow"/></Link></div><div className="arena-coach"><img src="/images/jon.webp" alt="Founder and coach Jon Chick" loading="lazy"/><span>Coach Jon Chick</span></div></section>
 <section className="arena-training"><div className="arena-training-heading"><h2>Train in Plymouth.</h2><Link href="/gym" className="link-arrow">Schedule and pricing <Icon name="arrow"/></Link></div><div className="arena-training-grid">{programs.map(p=><Link href={'/'+p.slug} key={p.slug}><img src={p.image} alt={p.alt} loading="lazy"/><div><h3>{p.title}</h3><Icon name="arrow" size={24}/></div></Link>)}</div></section>
 </div>
}
