import Link from 'next/link';
import Icon from './Icon';
import {money} from '../lib/commerce';
export default function ProductCard({product:p}){
 const image=p.featuredImage||p.images?.nodes?.[0],alternate=p.preview?p.images?.nodes?.find(im=>im.url!==image?.url):null;
 return <Link href={'/products/'+p.handle} className="product-card club-product-card"><div className="product-image">{image?<><img className="card-primary" src={image.url} alt={image.altText||p.title} loading="lazy"/>{alternate&&<img className="card-alternate" src={alternate.url} alt="" loading="lazy" aria-hidden="true"/>}</>:<div className="no-image">Image unavailable</div>}</div><div className="product-caption"><div><h3>{p.title}</h3>{!p.preview&&!p.availableForSale&&<p>Sold out</p>}</div>{!p.preview&&<span className="price">{p.priceRange.minVariantPrice.amount!==p.priceRange.maxVariantPrice.amount?'From ':''}{money(p.priceRange.minVariantPrice)}</span>}<span className="club-card-arrow"><Icon name="arrow" size={24}/></span></div></Link>;
}
