'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import Icon from './Icon';
import {useCart} from './Cart';

const links=[['Home','/'],['Shop gloves','/shop'],['The gym','/gym'],['Our story','/about'],['Contact','/contact']];
const isActive=(path,href)=>path===href||(href==='/shop'&&path.startsWith('/products/'))||(href==='/gym'&&['/adult-classes','/kids-classes','/private-lessons'].includes(path));
function RailIcon({name}) {
 if(name==='gym')return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 3v18M20 3v18M4 6h16M4 12h16M4 18h16"/><path d="M2 21h4M18 21h4"/></svg>;
 if(name==='gloves')return <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M7 16c-2-2-4-4-4-7 0-5 3-7 7-7s7 3 7 7v2h1c2 0 3 1 3 3 0 3-3 4-5 5H7zM7 19v3h9v-3M7 16h10"/></svg>;
 return <Icon name={name}/>;
}
export default function Header(){
 const {cart,setOpen}=useCart(),[menu,setMenu]=useState(false),[search,setSearch]=useState(false);
 const path=usePathname(),dialog=useRef(null),input=useRef(null);
 useEffect(()=>{setMenu(false);setSearch(false)},[path]);
 useEffect(()=>{const d=dialog.current;if((menu||search)&&!d.open)d.showModal();else if(!menu&&!search&&d.open)d.close();if(search)input.current?.focus()},[menu,search]);
 const close=()=>{setMenu(false);setSearch(false)};
 const openBag=()=>{close();setOpen(true)};
 const quantity=cart?.totalQuantity||0;
 return <>
  <header className="corner-rail" aria-label="Site header">
   <Link href="/" className="rail-brand" aria-label="Body Work Boxing home"><img src="/images/brand.png" alt="Body Work Boxing"/></Link>
   <nav className="rail-nav" aria-label="Main navigation">{links.map(([title,href])=><Link key={href} href={href} aria-current={isActive(path,href)?'page':undefined}>{title}<Icon name="arrow" size={17}/></Link>)}</nav>
   <div className="rail-tools">
    <button onClick={()=>{setSearch(true);setMenu(false)}}><Icon name="search"/>Search</button>
    <button onClick={openBag}><Icon name="bag"/>Bag{quantity>0?' ('+quantity+')':''}</button>
   </div>
   {path!=='/'&&<div className="rail-location">Plymouth, MA<br/>Est. 2019</div>}
  </header>
  {path!=='/'&&path!=='/shop'&&<Link className="mobile-brand" href="/" aria-label="Body Work Boxing home"><img src="/images/brand.png" alt="Body Work Boxing"/></Link>}
  <nav className="mobile-dock" aria-label="Mobile navigation">
   <Link href="/shop" aria-current={isActive(path,'/shop')?'page':undefined}><RailIcon name="gloves"/><span>Shop</span></Link>
   <Link href="/gym" aria-current={isActive(path,'/gym')?'page':undefined}><RailIcon name="gym"/><span>Gym</span></Link>
   <button onClick={()=>{setMenu(true);setSearch(false)}} aria-expanded={menu} aria-controls="corner-menu"><Icon name="menu"/><span>Menu</span></button>
   <button onClick={openBag}><Icon name="bag"/><span>Bag{quantity>0?' ('+quantity+')':''}</span></button>
  </nav>
  <dialog ref={dialog} id="corner-menu" className="corner-menu" aria-label={search?'Search products':'Site menu'} onCancel={close} onClose={close} onClick={e=>{if(e.target===dialog.current)close()}}>
   <div className="corner-menu-content">
    <div className="corner-menu-top"><Link href="/" onClick={close}><img src="/images/brand.png" alt="Body Work Boxing home"/></Link><button className="icon-btn" onClick={close} aria-label="Close menu"><Icon name="close" size={30}/></button></div>
    {search?<form className="corner-search" action="/shop" onSubmit={close}><label htmlFor="corner-search">Search the shop</label><div><input id="corner-search" name="q" ref={input} placeholder="Search products" required/><button className="btn primary" type="submit">Search <Icon name="arrow"/></button></div></form>:<><nav aria-label="All pages" className="menu-links">{links.map(([title,href])=><Link key={href} href={href} onClick={close} aria-current={isActive(path,href)?'page':undefined}>{title}<Icon name="arrow" size={30}/></Link>)}</nav><button className="menu-search-button" onClick={()=>{setSearch(true);setMenu(false)}}><Icon name="search"/>Search the shop</button></>}
   </div>
  </dialog>
 </>;
}
