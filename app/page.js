import Link from 'next/link';
import Icon from '../components/Icon';
import EquipmentIndex from '../components/EquipmentIndex';
import {catalog} from '../lib/shopify';
import {isGlove} from '../lib/equipment';
import {programs} from '../lib/content';
import CornerGuide from '../components/CornerGuide';
export const dynamic='force-dynamic';
export default async function Home(){
 const {products,status}=await catalog();
 const gloves=products.filter(isGlove);
 const heroSlots=[{name:'Red and black strap gloves',handle:'red-strap-gloves',url:'/images/equipment/red-strap.webp',tone:'red'},{name:'Blue and black strap gloves',handle:'blue-strap-gloves',url:'/images/equipment/blue-strap.webp',tone:'blue'}].map((s,i)=>{
 const p=status==='preview'?gloves.find(p=>p.handle===s.handle):gloves[i];
 const im=p?.featuredImage||p?.images?.nodes?.[0];
 return p&&im?{...s,name:p.title,url:im.url,alt:im.altText||p.title,href:'/products/'+p.handle}:{...s,alt:s.name,href:'/shop?category=gloves',name:'Explore gloves'};
 });
 return <div className="club-home">
 <section className="corner-show" aria-labelledby="home-title"><div className="corner-show-head"><h1 id="home-title">Boxing gloves</h1><Link href="/shop?category=gloves" className="club-action">Shop gloves <Icon name="arrow" size={29}/></Link></div>
 <div className="corner-spread">{heroSlots.map(s=><Link href={s.href} key={s.tone} className={'corner-product corner-product-'+s.tone}><div className="corner-image"><img src={s.url} alt={s.alt} fetchPriority="high"/></div><div className="corner-product-caption"><span>{s.name}</span><Icon name="arrow" size={24}/></div></Link>)}<div className="corner-centerline" aria-hidden="true"><i/><i/><i/></div></div></section>
 {gloves.length>0&&<section className="club-catalog"><div className="club-section-head"><h2>Glove collection</h2><Link href="/shop?category=gloves" className="club-text-link">View all gloves <Icon name="arrow"/></Link></div><EquipmentIndex products={gloves.slice(0,12)}/></section>}
 <section className="club-category-door"><Link href="/shop?category=strap"><Icon name="glove" size={36}/><h2>Strap gloves</h2><Icon name="arrow" size={30}/></Link><Link href="/shop?category=lace"><Icon name="glove" size={36}/><h2>Lace-up gloves</h2><Icon name="arrow" size={30}/></Link><Link href="/shop?category=mitts"><Icon name="mitt" size={36}/><h2>Focus mitts</h2><Icon name="arrow" size={30}/></Link></section>
 <section className="club-gym" id="our-gym"><div className="club-gym-photograph"><img src="/images/adults.webp" alt="Boxers and coaches at the Body Work Boxing gym in Plymouth" loading="lazy"/><div className="photo-ropes" aria-hidden="true"><i/><i/><i/></div><div className="club-gym-title"><h2>Inside<br/>the gym</h2></div></div><div className="club-gym-ticket"><div><p>Body Work Boxing has been teaching the fundamentals of boxing in Plymouth, Massachusetts since 2019.</p><Link className="club-text-link" href="/about">Our story <Icon name="arrow"/></Link></div><nav aria-label="Training programs">{programs.map(p=><Link href={'/'+p.slug} key={p.slug}>{p.title}<Icon name="arrow"/></Link>)}</nav></div></section>
 <section className="club-guide"><div className="club-guide-heading"><Icon name="bell" size={66}/><h2>Choose<br/>your gloves</h2></div><div className="club-guide-body"><p>Choose around the type of boxing you do. Ask your coach about the right weight and fit.</p><CornerGuide/><Link className="club-text-link" href="/contact">Ask a coach <Icon name="arrow"/></Link></div></section>
 <section className="club-last-call"><h2>Shop boxing gloves</h2><Link className="club-action" href="/shop?category=gloves">Explore the collection <Icon name="arrow" size={28}/></Link></section>
 </div>;
}
