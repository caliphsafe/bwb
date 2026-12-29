import Link from 'next/link';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import {catalog} from '../lib/shopify';
import {programs} from '../lib/content';
import CornerGuide from '../components/CornerGuide';
export const dynamic='force-dynamic';
export default async function Home(){
 const {products,status}=await catalog();
 const product=products.find(p=>/glove/i.test(p.title))||products[0];
 const destination=status==='preview'&&product?'/products/'+product.handle:'/shop';
 return <div className="bwb-home">
  <section className="fight-bill" aria-labelledby="main-title">
   <div className="bill-stripes" aria-hidden="true"><i/><i/><i/><i/></div>
   <div className="bill-masthead">
    <img className="bill-logo" src="/images/brand.png" alt="Body Work Boxing" fetchPriority="high"/>
   </div>
   <div className="bill-stage">
    <h1 id="main-title"><span>Boxing</span> <span>gloves</span></h1>
    <Link className="bill-gloves" href={destination} aria-label="Explore Body Work Boxing gloves"><img src="/images/gloves.webp" alt="Body Work Boxing black and neon yellow gloves" fetchPriority="high"/></Link>
   </div>
   <div className="bill-actions">
    <p className="bill-origin">Plymouth, Massachusetts<br/><strong>Est. 2019</strong></p>
    <Link href={destination} className="fight-ticket"><span>Shop gloves</span><span className="ticket-end"><Icon name="arrow" size={30}/></span></Link>
    <Link href="#our-gym" className="bill-gym-link">The gym <Icon name="arrow" size={19}/></Link>
   </div>
  </section>
  {status==='live'&&products.length>0&&<section className="wrap catalog-section"><div className="section-heading"><h2>Shop the collection</h2><Link className="link-arrow" href="/shop">Shop all <Icon name="arrow"/></Link></div><div className="product-grid">{products.slice(0,6).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>}
  <section className="corner-work" id="glove-guide">
   <div className="corner-work-image"><img src="/images/gloves.webp" alt="Close-up of the Body Work Boxing glove branding and craftsmanship" loading="lazy"/></div>
   <div className="corner-work-content">
    <h2>Find your gloves</h2>
    <p>Choose your gloves around the type of training you do.</p>
    <CornerGuide/>
    <Link href={destination} className="fight-ticket ticket-light"><span>Explore gloves</span><span className="ticket-end"><Icon name="arrow" size={25}/></span></Link>
   </div>
  </section>
  <section id="our-gym" className="gym-bill">
   <div className="gym-bill-image"><img src="/images/adults.webp" alt="Boxers and coaches training at the Body Work Boxing gym in Plymouth" loading="lazy"/></div>
   <div className="gym-bill-caption"><h2>Our home<br/>in Plymouth.</h2><div><p>Body Work Boxing has been teaching the fundamentals of boxing in Massachusetts since 2019.</p><Link className="btn primary" href="/about">Meet the team <Icon name="arrow"/></Link></div></div>
   <nav className="program-bill" aria-label="Boxing programs">{programs.map(p=><Link key={p.slug} href={'/'+p.slug}><span>{p.title}</span><Icon name="arrow" size={32}/></Link>)}</nav>
  </section>
 </div>;
}
