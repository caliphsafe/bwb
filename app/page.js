import Link from 'next/link';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import {catalog} from '../lib/shopify';
import {ringCategories} from '../lib/equipment';
import {programs} from '../lib/content';
export const dynamic='force-dynamic';
export default async function Home(){
 const {products,status}=await catalog();
 return <div className="bwb-home">
  <section className="ring-showroom" aria-labelledby="main-title">
   <div className="ring-canvas">
    <div className="ring-masthead">
     <div className="ring-title"><h1 id="main-title">Boxing<br/> equipment</h1><p>Plymouth, Massachusetts</p></div>
     <img className="ring-logo" src="/images/brand.png" alt="Body Work Boxing" fetchPriority="high"/>
     <div className="ring-entry"><Link className="ring-action" href="/shop">Shop equipment <Icon name="arrow" size={28}/></Link><Link className="ring-secondary" href="#our-gym">The gym <Icon name="arrow" size={18}/></Link></div>
    </div>
    <div className="ring-ropes" aria-hidden="true"><i/><i/><i/></div>
    <div className="ring-display">
     {ringCategories.map((c,i)=><Link className={'ring-station station-'+c.id} key={c.id} href={'/shop?category='+c.id}><div className="station-photo"><img src={c.photo.url} alt={c.photo.altText} fetchPriority={i===0?'high':'auto'}/></div><div className="station-caption"><h2>{c.label}</h2><span className="station-arrow"><Icon name="arrow" size={26}/></span></div></Link>)}
    </div>
    <div className="ring-ropes lower-ropes" aria-hidden="true"><i/><i/><i/></div>
   </div>
   <div className="ring-apron"><span>Body Work Boxing</span><Link href="/shop">View all equipment <Icon name="arrow" size={22}/></Link></div>
  </section>
  {products.length>0&&<section className="equipment-lineup wrap"><div className="lineup-heading"><h2>From the equipment room</h2><Link className="link-arrow" href="/shop">Shop all <Icon name="arrow"/></Link></div><div className="product-grid">{products.slice(0,8).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>}
  <section id="our-gym" className="gym-bill ringside-gym">
   <div className="gym-bill-image"><img src="/images/adults.webp" alt="Boxers and coaches training at Body Work Boxing in Plymouth" loading="lazy"/></div>
   <div className="gym-bill-caption"><h2>Inside the<br/>gym</h2><div><p>Body Work Boxing has been teaching the fundamentals of boxing in Massachusetts since 2019.</p><Link className="btn primary" href="/about">Meet the team <Icon name="arrow"/></Link></div></div>
   <nav className="program-bill" aria-label="Boxing programs">{programs.map(p=><Link key={p.slug} href={'/'+p.slug}><span>{p.title}</span><Icon name="arrow" size={32}/></Link>)}</nav>
  </section>
 </div>;
}
