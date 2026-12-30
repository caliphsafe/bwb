'use client';
import {useState} from 'react';
import Link from 'next/link';
import Icon from './Icon';
import {money} from '../lib/commerce';
export default function EquipmentIndex({products}){
 const [selected,setSelected]=useState(products[0]?.id),p=products.find(x=>x.id===selected)||products[0];
 if(!p)return null;
 const photo=p.featuredImage||p.images?.nodes?.[0];
 return <div className="catalog-index"><div className="catalog-display"><Link href={'/products/'+p.handle} className="catalog-display-photo" aria-label={'View '+p.title}>{photo?<img src={photo.url} alt={photo.altText||p.title} loading="lazy"/>:<span>Image unavailable</span>}</Link><div className="catalog-display-info"><div><h3>{p.title}</h3>{!p.preview&&<p>{p.priceRange.minVariantPrice.amount!==p.priceRange.maxVariantPrice.amount?'From ':''}{money(p.priceRange.minVariantPrice)}{!p.availableForSale?' (sold out)':''}</p>}</div><Link href={'/products/'+p.handle} className="club-action">View gloves <Icon name="arrow" size={25}/></Link></div></div><div className="catalog-selector" aria-label="Select a glove">{products.map(item=>{const im=item.featuredImage||item.images?.nodes?.[0];return <button type="button" aria-pressed={item.id===p.id} key={item.id} onClick={()=>setSelected(item.id)}>{im&&<img src={im.url} alt="" loading="lazy"/>}<span>{item.title}</span><Icon name="arrow" size={20}/></button>})}</div></div>;
}
