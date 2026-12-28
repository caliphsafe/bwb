'use client';
import {useState,useEffect,useRef} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import Icon from './Icon';
import {useCart} from './Cart';
const links=[['Shop','/shop'],['The gym','/gym'],['Our story','/about'],['Contact','/contact']];
export default function Header(){const {cart,setOpen}=useCart(),[menu,setMenu]=useState(false),[search,setSearch]=useState(false);const path=usePathname();const ref=useRef(null);
 useEffect(()=>{setMenu(false);setSearch(false)},[path]);useEffect(()=>{if(search)ref.current?.focus()},[search]);
 useEffect(()=>{const f=e=>{if(e.key==='Escape'){setMenu(false);setSearch(false)}};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[]);
 return <header className="site-header"><div className="utility"><span>Plymouth, Massachusetts</span><Link href="/gym">Train with us <Icon name="arrow" size={14}/></Link></div><div className="nav-shell"><div className="nav-inner"><button className="icon-btn mobile-menu" onClick={()=>{setMenu(!menu);setSearch(false)}} aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="mobile-nav"><Icon name={menu?'close':'menu'}/></button><Link href="/" className="brand" aria-label="Body Work Boxing home"><img src="/images/logo.webp" alt="Body Work Boxing 02360, Est. 2019"/></Link><nav aria-label="Main navigation" className="desktop-nav">{links.map(([t,h])=><Link key={h} href={h} className={path===h?'active':''} aria-current={path===h?'page':undefined}>{t}</Link>)}</nav><div className="nav-actions"><button className="icon-btn" aria-expanded={search} aria-controls="site-search" aria-label="Search shop" onClick={()=>{setSearch(!search);setMenu(false)}}><Icon name="search"/></button><button className="icon-btn bag-trigger" onClick={()=>{setOpen(true);setMenu(false);setSearch(false)}} aria-label={'Open bag'+(cart?.totalQuantity?', '+cart.totalQuantity+' items':'')}><Icon name="bag"/>{cart?.totalQuantity>0&&<span>{cart.totalQuantity}</span>}</button></div></div>
 {menu&&<nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">{links.map(([t,h])=><Link key={h} href={h} onClick={()=>setMenu(false)}>{t}<Icon name="arrow"/></Link>)}<Link href="/faqs">FAQs<Icon name="arrow"/></Link></nav>}
 {search&&<form id="site-search" className="searchbox" action="/shop" onSubmit={()=>setSearch(false)}><label className="sr-only" htmlFor="header-search">Search products</label><input id="header-search" ref={ref} name="q" placeholder="Search products" autoComplete="off" required/><button className="btn primary" type="submit">Search <Icon name="arrow"/></button></form>}
 </div></header>
}
