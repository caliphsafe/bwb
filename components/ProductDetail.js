'use client';
import {useState} from 'react';
import Link from 'next/link';
import Icon from './Icon';
import {useCart} from './Cart';
import {money,initialSelection,variantFor} from '../lib/commerce';
export default function ProductDetail({product:p}){
 const variants=p.variants.nodes;
 const [selected,setSelected]=useState(initialSelection(p)),[image,setImage]=useState(()=>variantFor(variants,initialSelection(p))?.image||p.featuredImage||p.images.nodes[0]),[qty,setQty]=useState(1);
 const {add,busy,loading}=useCart();
 const variant=variantFor(variants,selected);
 const options=p.options.filter(o=>!(o.name==='Title'&&o.values.length===1&&o.values[0]==='Default Title'));
 function choose(name,value){const next={...selected,[name]:value};let match=variantFor(variants,next);if(!match?.availableForSale){match=variants.find(v=>v.availableForSale&&v.selectedOptions.some(o=>o.name===name&&o.value===value));if(match){for(const o of match.selectedOptions)next[o.name]=o.value;}}setSelected(next);setImage(match?.image||p.featuredImage||p.images.nodes[0]);}
 const images=p.images.nodes;
 return <section className="product-detail wrap"><div className="gallery"><div className="gallery-main">{image?<img src={image.url} alt={image.altText||p.title} fetchPriority="high"/>:<div className="no-image">Image unavailable</div>}</div>{images.length>1&&<div className="thumbs">{images.map((im,i)=><button className={image?.url===im.url?'selected':''} key={im.url} aria-label={'View product image '+(i+1)} aria-pressed={image?.url===im.url} onClick={()=>setImage(im)}><img src={im.url} alt={im.altText||p.title}/></button>)}</div>}</div>
 <div className="product-info"><Link className="back-link" href="/shop">All equipment</Link><h1>{p.title}</h1>
 {!p.preview&&<p className="detail-price">{money(variant?.price||p.priceRange.minVariantPrice)} {variant?.compareAtPrice&&Number(variant.compareAtPrice.amount)>Number(variant.price.amount)&&<del>{money(variant.compareAtPrice)}</del>}</p>}
 {p.description&&<p className="product-description">{p.description}</p>}
 {p.preview?<><div className="launch-note"><strong>Online ordering coming soon.</strong></div><Link className="btn primary full" href={"/contact?subject="+encodeURIComponent(p.title)}>Ask about this item <Icon name="arrow"/></Link></>:<>
 {options.map(o=><fieldset className="options" key={o.name}><legend>{o.name}: <strong>{selected[o.name]}</strong></legend><div className="option-row">{o.values.map(value=>{const available=variants.some(v=>v.availableForSale&&v.selectedOptions.some(s=>s.name===o.name&&s.value===value));return <button type="button" key={value} disabled={!available} className={selected[o.name]===value?'selected':''} aria-pressed={selected[o.name]===value} onClick={()=>choose(o.name,value)}>{value}{!available?' (sold out)':''}</button>})}</div></fieldset>)}
 <div className="buy-row"><div className="quantity"><button onClick={()=>setQty(Math.max(1,qty-1))} aria-label="Decrease quantity" disabled={qty===1}><Icon name="minus" size={16}/></button><span aria-live="polite">{qty}</span><button onClick={()=>setQty(Math.min(99,qty+1))} aria-label="Increase quantity" disabled={qty===99}><Icon name="plus" size={16}/></button></div><button className="btn primary" disabled={!variant?.availableForSale||busy||loading} onClick={()=>add(variant.id,qty)}>{busy?'Adding…':!variant?.availableForSale?'Sold out':'Add to bag'} <Icon name="bag"/></button></div></>}
 <details><summary>Need help choosing equipment?</summary><p>Contact the Body Work Boxing team for advice on fit and your training needs.</p><Link href="/contact">Contact us</Link></details><details><summary>Shipping and returns</summary><p>{p.preview?'Contact us for ordering and fulfillment details.':'Shipping options and costs are shown at checkout. For returns, contact the Body Work Boxing team.'}</p><Link href="/contact">Get help</Link></details></div></section>
}
