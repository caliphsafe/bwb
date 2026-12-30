'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import Icon from './Icon';
import DockIcon from './DockIcon';
import {useCart} from './Cart';
import {primaryDestinations,activeDestination} from '../lib/navigation';
export default function Header({accountUrl}){
 const {cart,open,setOpen}=useCart();
 const path=usePathname(),quantity=cart?.totalQuantity||0;
 const cartLabel=quantity?'Cart, '+quantity+' '+(quantity===1?'item':'items'):'Cart';
 return <><header className={'club-header'+(path==='/'?' club-header-home':' club-header-interior')}>
 <div className="club-entrance">
 <nav className="club-corner club-corner-red" aria-label="Shopping"><Link href="/shop" className="corner-main" aria-current={activeDestination(path,'/shop')}><Icon name="glove" size={33}/><span>Shop</span><Icon name="arrow" size={28}/></Link><Link href="/shop?category=mitts" className="corner-small">Focus mitts <Icon name="arrow" size={18}/></Link></nav>
 <Link href="/" className="club-brand" aria-label="Body Work Boxing home" aria-current={activeDestination(path,'/')}><img src="/images/brand.png" alt="Body Work Boxing" fetchPriority={path==='/'?'high':'auto'}/></Link>
 <nav className="club-corner club-corner-blue" aria-label="The club"><Link href="/gym" className="corner-main" aria-current={activeDestination(path,'/gym')}><Icon name="ring" size={33}/><span>The gym</span><Icon name="arrow" size={28}/></Link><div className="corner-links"><Link href="/about" aria-current={activeDestination(path,'/about')}>About</Link><Link href="/contact" aria-current={activeDestination(path,'/contact')}>Contact</Link></div></nav>
 </div>
 <div className="club-utility"><span className="club-location">Plymouth, MA <span>Est. 2019</span></span><div className="club-tools"><Link href="/shop#equipment-search"><Icon name="search" size={20}/>Search</Link>{accountUrl&&<a href={accountUrl}><Icon name="account" size={20}/>Account</a>}<button type="button" aria-label={cartLabel} aria-haspopup="dialog" aria-expanded={open} aria-controls="shopping-cart" onClick={()=>setOpen(true)}><Icon name="bag" size={21}/>Cart{quantity>0?' ('+quantity+')':''}</button></div></div>
 </header>
 <nav className="club-dock" aria-label="Primary mobile navigation">
 {primaryDestinations.map(({href,label,icon})=><Link key={href} href={href} aria-current={activeDestination(path,href)}><span className="dock-icon"><DockIcon name={icon}/></span><span className="dock-label">{label}</span></Link>)}
 <button type="button" aria-label={cartLabel} aria-haspopup="dialog" aria-expanded={open} aria-controls="shopping-cart" onClick={()=>setOpen(true)}><span className="dock-icon"><DockIcon name="cart"/>{quantity>0&&<span className="dock-count" aria-hidden="true">{quantity>99?'99+':quantity}</span>}</span><span className="dock-label">Cart</span></button>
 </nav></>;
}
