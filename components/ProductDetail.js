'use client';
import {useRef,useState} from 'react';
import Link from 'next/link';
import Icon from './Icon';
import {useCart} from './Cart';
import {money,initialSelection,variantFor,selectedProductImage} from '../lib/commerce';
export default function ProductDetail({product:p}){
 const variants=p.variants.nodes;
 const [selected,setSelected]=useState(()=>initialSelection(p)),[view,setView]=useState(null),[qty,setQty]=useState(1);
 const zoom=useRef(null);
 const {add,busy,loading}=useCart();
 const variant=variantFor(variants,selected);
 const image=view||selectedProductImage(p,variant);
 const options=p.options.filter(o=>!(o.name==='Title'&&o.values.length===1&&o.values[0]==='Default Title'));
 function choose(name,value){setSelected(s=>({...s,[name]:value}));setView(null)}
 const images=[...new Map([...(p.images?.nodes||[]),...variants.map(v=>v.image).filter(Boolean)].filter(im=>im?.url).map(im=>[im.url,im])).values()];
 const values=Object.entries(selected);
 const price=variant?.price||p.priceRange?.minVariantPrice;
 return <section className="product-detail club-detail wrap">
 <div className="gallery club-gallery"><Link className="back-link" href="/shop">All equipment</Link><div className="gallery-main">{image?<><img src={image.url} alt={image.altText||p.title} fetchPriority="high"/><button className="gallery-zoom" type="button" aria-label="Enlarge product image" onClick={()=>zoom.current?.showModal()}><Icon name="plus" size={25}/></button></>:<div className="no-image">{p.images?.nodes?.length?'Selected option photo unavailable. Browse product photos below.':'Image unavailable'}</div>}</div>
 {images.length>1||(!image&&images.length>0)?<div className="thumbs" aria-label="Product photos">{images.map((im,i)=><button type="button" className={image?.url===im.url?'selected':''} key={im.url} aria-label={'View product photo '+(i+1)} aria-pressed={image?.url===im.url} onClick={()=>setView(im)}><img src={im.url} alt={im.altText||p.title}/></button>)}</div>:null}
 {view&&options.some(o=>/^(colou?r|colorway)$/i.test(o.name)&&o.values.length>1)&&<button className="text-button return-photo" onClick={()=>setView(null)}>Show selected color</button>}
 <dialog ref={zoom} className="photo-dialog" aria-label="Enlarged product image" onClick={e=>{if(e.target===zoom.current)zoom.current.close()}}><div><button className="icon-btn" type="button" aria-label="Close enlarged image" onClick={()=>zoom.current.close()}><Icon name="close" size={30}/></button>{image&&<img src={image.url} alt={image.altText||p.title}/>}</div></dialog>
 </div>
 <div className="product-info club-product-info"><h1>{p.title}</h1>
 {!p.preview&&<p className="detail-price" aria-live="polite">{!variant&&price?'From ':''}{money(price)} {variant?.compareAtPrice&&Number(variant.compareAtPrice.amount)>Number(variant.price.amount)&&<del>{money(variant.compareAtPrice)}</del>}</p>}
 {p.description&&!p.preview&&<p className="product-description">{p.description}</p>}
 {p.preview?<><dl className="equipment-specs">{p.productType&&<div><dt>Equipment</dt><dd>{p.productType}</dd></div>}{p.color&&<div><dt>Color</dt><dd>{p.color}</dd></div>}</dl><p className="launch-note">Online ordering coming soon. Contact us for weights, pricing and availability.</p><Link className="btn primary full" href={"/contact?subject="+encodeURIComponent(p.title)}>Ask about this item <Icon name="arrow"/></Link></>:<>
 {options.map(o=><fieldset className="options" key={o.name}><legend>{o.name}: <strong>{selected[o.name]}</strong></legend><div className="option-row">{o.values.map(value=>{const available=variants.some(v=>v.availableForSale&&v.selectedOptions.some(s=>s.name===o.name&&s.value===value));return <button type="button" key={value} disabled={!available} className={selected[o.name]===value?'selected':''} aria-pressed={selected[o.name]===value} onClick={()=>choose(o.name,value)}>{value}{!available?' (sold out)':''}</button>})}</div></fieldset>)}
 {!variant&&<p className="notice" role="status">This option combination is unavailable. Choose a different option.</p>}
 <div className="buy-row purchase-row-live"><div className="quantity"><button onClick={()=>setQty(Math.max(1,qty-1))} aria-label="Decrease quantity" disabled={qty===1}><Icon name="minus" size={16}/></button><span aria-live="polite">{qty}</span><button onClick={()=>setQty(Math.min(99,qty+1))} aria-label="Increase quantity" disabled={qty===99}><Icon name="plus" size={16}/></button></div><button className="btn primary" disabled={!variant?.availableForSale||busy||loading} onClick={()=>variant?.availableForSale&&add(variant.id,qty)}>{busy?'Adding…':!variant?'Unavailable':!variant.availableForSale?'Sold out':'Add to cart'} <Icon name="bag"/></button></div>
 {values.length>0&&<details><summary>Selected specifications</summary><dl className="equipment-specs">{values.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></details>}</>}
 <details><summary>Choosing your equipment</summary><p>Contact the Body Work Boxing team for advice on fit and training needs.</p><Link href="/contact">Contact us</Link></details><details><summary>Shipping and returns</summary><p>{p.preview?'Contact us for ordering and fulfillment details.':'Shipping options and costs are shown at checkout. For returns, contact the Body Work Boxing team.'}</p><Link href="/contact">Get help</Link></details></div></section>
}
