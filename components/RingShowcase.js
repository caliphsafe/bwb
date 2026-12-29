'use client';
import {useState} from 'react';
import Link from 'next/link';
import Icon from './Icon';
export default function RingShowcase({images,title,price,destination}){
 const [index,setIndex]=useState(0),[zoom,setZoom]=useState(false);
 const photo=images[index]||images[0];
 function change(n){setIndex(n);setZoom(false)}
 return <div className="arena-ring">
 <div className="arena-ropes" aria-hidden="true"><i/><i/><i/><b/><b/><b/><b/></div>
 <div className="arena-corner corner-shop"><Link href="/shop">Shop gloves <Icon name="arrow" size={18}/></Link></div>
 <div className="arena-corner corner-guide-link"><a href="#glove-guide">Glove guide <Icon name="arrow" size={18}/></a></div>
 <div className="arena-corner corner-story"><Link href="/about">Our story <Icon name="arrow" size={18}/></Link></div>
 <div className="arena-corner corner-gym"><Link href="/gym">The gym <Icon name="arrow" size={18}/></Link></div>
 <div className="arena-center">
 <div className={'arena-photo'+(zoom?' is-zoomed':'')}><img src={photo.url} alt={photo.altText||title} fetchPriority="high"/><button type="button" className="arena-zoom" aria-label={zoom?'Zoom out of gloves':'Zoom in on gloves'} aria-pressed={zoom} onClick={()=>setZoom(!zoom)}><Icon name={zoom?'minus':'plus'}/></button></div>
 {images.length>1&&<div className="arena-thumbs" aria-label="Product images">{images.slice(0,6).map((im,i)=><button key={im.url} type="button" onClick={()=>change(i)} aria-pressed={index===i} aria-label={'View product image '+(i+1)}><img src={im.url} alt=""/></button>)}</div>}
 <Link className="arena-product-link" href={destination}><span>{title}</span>{price&&<strong>{price}</strong>}<Icon name="arrow" size={24}/></Link>
 </div></div>
}
