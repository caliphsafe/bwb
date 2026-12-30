import Link from 'next/link';
import Icon from '../components/Icon';
import CampaignGloves from '../components/CampaignGloves';
import ProductCard from '../components/ProductCard';
import {catalog} from '../lib/shopify';
import {isGlove} from '../lib/equipment';
import {programs} from '../lib/content';
import CornerGuide from '../components/CornerGuide';
export const dynamic='force-dynamic';
const Star=()=> <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2 61 36 97 36 68 57 79 92 50 71 21 92 32 57 3 36 39 36Z" fill="currentColor"/></svg>;
export default async function Home(){
 const {products,status}=await catalog(),gloves=products.filter(isGlove);
 const href=(handle,category='gloves')=>status==='preview'&&products.some(p=>p.handle===handle)?'/products/'+handle:'/shop?category='+category;
 return <div className="fight-campaign-home">
 <section className="fight-campaign" aria-labelledby="fight-title">
  <div className="campaign-stripes" aria-hidden="true"><i/><i/><i/><i/><i/></div><div className="campaign-star" aria-hidden="true"><Star/></div>
  <div className="campaign-type"><h1 id="fight-title">Boxing<br/>gloves</h1></div>
  <Link className="campaign-object" href={href('red-strap-gloves')} aria-label="Explore red and black boxing gloves"><CampaignGloves tone="red" id="hero-red-glove" alt="Red and black Body Work Boxing strap gloves"/></Link>
  <div className="campaign-bottom"><Link href="/shop?category=gloves" className="fight-button">Shop gloves <Icon name="arrow" size={30}/></Link><Link className="campaign-product-link" href={href('red-strap-gloves')}>Red and black strap gloves <Icon name="arrow" size={21}/></Link></div>
 </section>
 <section className="fight-equipment" aria-labelledby="equipment-heading">
 <div className="fight-section-head"><h2 id="equipment-heading">The glove<br/>collection</h2><Link href="/shop?category=gloves" className="fight-underlink">View all gloves <Icon name="arrow" size={24}/></Link></div>
 <div className="equipment-spread">
  <Link href={href('black-lace-gloves','lace')} className="equipment-feature equipment-lace"><div className="equipment-feature-type"><h3>Lace-up<br/>gloves</h3><Icon name="arrow" size={30}/></div><CampaignGloves tone="black" id="home-black-glove" alt="Black Body Work Boxing lace-up gloves"/></Link>
  <Link href={href('blue-strap-gloves','strap')} className="equipment-feature equipment-strap"><div className="equipment-feature-type"><h3>Strap<br/>gloves</h3><Icon name="arrow" size={30}/></div><CampaignGloves tone="blue" id="home-blue-glove" alt="Blue and black Body Work Boxing strap gloves"/></Link>
 </div>
 {gloves.length>0&&<div className="fight-home-rack">{gloves.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div>}
 <Link className="focus-mitt-link" href="/shop?category=mitts"><img src="/images/equipment/gold-mitts-front.webp" alt="Gold Body Work Boxing focus mitts" loading="lazy"/><h3>Focus mitts</h3><span>Shop mitts <Icon name="arrow" size={25}/></span></Link>
 </section>
 <section className="fight-gym"><div className="fight-gym-photo"><img src="/images/adults.webp" alt="Boxers and coaches at the Body Work Boxing gym" loading="lazy"/><div className="fight-gym-title"><h2>Inside<br/>the gym</h2></div></div><div className="fight-gym-info"><div><p>Boxing training in Plymouth, Massachusetts since 2019.</p><Link href="/about" className="fight-underlink">Our story <Icon name="arrow"/></Link></div><div className="fight-program-list">{programs.map(p=><Link href={'/'+p.slug} key={p.slug}>{p.title}<Icon name="arrow" size={24}/></Link>)}</div></div></section>
 <section className="fight-advice"><div><h2>Find your<br/>gloves</h2><Link href="/contact" className="fight-underlink">Ask a coach <Icon name="arrow"/></Link></div><CornerGuide/></section>
 </div>;
}