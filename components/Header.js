'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import Icon from './Icon';
import {useCart} from './Cart';
const links=[['Shop gloves','/shop?category=gloves','glove'],['Focus mitts','/shop?category=mitts','mitt'],['The gym','/gym','ring'],['Our story','/about','bell'],['Contact','/contact','mail']];
export default function Header({accountUrl}){
 const {cart,setOpen}=useCart(),[panel,setPanel]=useState(''),dialog=useRef(null),input=useRef(null);
 const path=usePathname(),quantity=cart?.totalQuantity||0;
 const isShop=path==='/shop'||path.startsWith('/products/');
 useEffect(()=>setPanel(''),[path]);
 useEffect(()=>{const d=dialog.current;if(!d)return;if(panel&&!d.open)d.showModal();if(!panel&&d.open)d.close();if(panel==='search')input.current?.focus()},[panel]);
 const close=()=>setPanel('');
 function cartOpen(){if(dialog.current?.open)dialog.current.close();close();setOpen(true)}
 return <><header className="club-header">
  <div className="club-entrance">
   <nav className="club-corner club-corner-red" aria-label="Shopping"><Link href="/shop?category=gloves" className="corner-main"><Icon name="glove" size={33}/><span>Shop gloves</span><Icon name="arrow" size={28}/></Link><Link href="/shop?category=mitts" className="corner-small">Focus mitts <Icon name="arrow" size={18}/></Link></nav>
   <Link href="/" className="club-brand" aria-label="Body Work Boxing home"><img src="/images/brand.png" alt="Body Work Boxing" fetchPriority={path==='/'?'high':'auto'}/></Link>
   <nav className="club-corner club-corner-blue" aria-label="The club"><Link href="/gym" className="corner-main" aria-current={path==='/gym'?'page':undefined}><Icon name="ring" size={33}/><span>The gym</span><Icon name="arrow" size={28}/></Link><div className="corner-links"><Link href="/about">Our story</Link><Link href="/contact">Contact</Link></div></nav>
  </div>
  <div className="club-utility"><Link href="/" className="club-location">Plymouth, MA <span>Est. 2019</span></Link><div className="club-tools"><button onClick={()=>setPanel('search')} aria-expanded={panel==='search'} aria-controls="club-menu"><Icon name="search" size={20}/>Search</button>{accountUrl&&<a href={accountUrl}><Icon name="account" size={20}/>Account</a>}<button onClick={cartOpen}><Icon name="bag" size={21}/>Cart{quantity>0?' ('+quantity+')':''}</button></div></div>
 </header>
 <nav className="club-dock" aria-label="Mobile navigation"><Link href="/shop?category=gloves" aria-current={isShop?'page':undefined}><Icon name="glove" size={25}/><span>Shop gloves</span></Link><Link href="/gym" aria-current={path==='/gym'?'page':undefined}><Icon name="ring" size={24}/><span>Gym</span></Link><button onClick={()=>setPanel('menu')} aria-expanded={panel==='menu'} aria-controls="club-menu"><Icon name="menu" size={24}/><span>Menu</span></button><button onClick={cartOpen}><Icon name="bag" size={24}/><span>Cart{quantity>0?' ('+quantity+')':''}</span></button></nav>
 <dialog ref={dialog} id="club-menu" className="club-menu" aria-label={panel==='search'?'Search products':'Site menu'} onCancel={close} onClose={close} onClick={e=>{if(e.target===dialog.current)close()}}>
 <div className="club-menu-inner"><div className="club-menu-top"><Link href="/" onClick={close}><img src="/images/brand.png" alt="Body Work Boxing home"/></Link><button className="icon-btn" onClick={close} aria-label="Close menu"><Icon name="close" size={28}/></button></div>
 {panel==='search'?<form className="club-search" action="/shop" onSubmit={close}><label htmlFor="club-search-input">Search equipment</label><div><input id="club-search-input" name="q" ref={input} required/><button className="btn primary" type="submit">Search <Icon name="arrow"/></button></div></form>:<><nav aria-label="All pages" className="club-menu-links">{links.map(([title,href,icon])=><Link key={href} href={href} onClick={close}><Icon name={icon} size={24}/>{title}<Icon name="arrow" size={24}/></Link>)}{accountUrl&&<a href={accountUrl}><Icon name="account"/>Account<Icon name="arrow"/></a>}</nav><button className="club-menu-search" onClick={()=>setPanel('search')}><Icon name="search"/>Search equipment</button></>}
 </div></dialog></>;
}
