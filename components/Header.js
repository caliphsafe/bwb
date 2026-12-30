'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import Icon from './Icon';
import DockIcon from './DockIcon';
import {useCart} from './Cart';
import {primaryDestinations,activeDestination} from '../lib/navigation';
export default function Header({accountUrl}){
 const {cart,open,setOpen}=useCart(),path=usePathname(),quantity=cart?.totalQuantity||0;
 const cartLabel=quantity?'Cart, '+quantity+' '+(quantity===1?'item':'items'):'Cart';
 return <><header className={'fight-header'+(path==='/'?' fight-header-home':'')}>
 <Link href="/" className="fight-brand" aria-label="Body Work Boxing home"><img src="/images/brand.png" alt="Body Work Boxing" fetchPriority={path==='/'?'high':'auto'}/></Link>
 <div className="fight-header-index"><nav aria-label="Primary navigation" className="fight-desktop-nav">{primaryDestinations.filter(x=>x.href!=='/').map(x=><Link key={x.href} href={x.href} aria-current={activeDestination(path,x.href)}>{x.label==='Shop'?'Shop equipment':x.label}<Icon name="arrow" size={18}/></Link>)}</nav><div className="fight-header-tools"><Link href="/shop#equipment-search" aria-label="Search equipment"><Icon name="search" size={22}/><span>Search</span></Link>{accountUrl&&<a href={accountUrl}><Icon name="account"/><span>Account</span></a>}<button type="button" aria-label={cartLabel} aria-haspopup="dialog" aria-expanded={open} aria-controls="shopping-cart" onClick={()=>setOpen(true)}><DockIcon name="cart"/><span>Cart{quantity?' ('+quantity+')':''}</span></button></div></div>
 <div className="fight-header-location"><span>Plymouth, Massachusetts</span><span>Est. 2019</span></div>
 </header><nav className="fight-dock" aria-label="Primary mobile navigation">{primaryDestinations.map(({href,label,icon})=><Link key={href} href={href} aria-current={activeDestination(path,href)}><span className="fight-dock-icon"><DockIcon name={icon}/></span><span>{label}</span></Link>)}<button type="button" aria-label={cartLabel} aria-haspopup="dialog" aria-expanded={open} aria-controls="shopping-cart" onClick={()=>setOpen(true)}><span className="fight-dock-icon"><DockIcon name="cart"/>{quantity>0&&<b className="fight-count" aria-hidden="true">{quantity>99?'99+':quantity}</b>}</span><span>Cart</span></button></nav></>;
}