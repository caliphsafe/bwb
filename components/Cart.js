'use client';
import {createContext,useContext,useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import Icon from './Icon';
import {money,safeCheckout} from '../lib/commerce';
const Context=createContext(null);
export const useCart=()=>useContext(Context);
const request=async(action,input)=>{const res=await fetch('/api/cart',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,input})});const data=await res.json();if(!res.ok)throw new Error(data.error||'Unable to update your cart.');return data.cart;};
export function CartProvider({children,enabled}){
 const [cart,setCart]=useState(null),[open,setOpen]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[loading,setLoading]=useState(enabled);
 const id=useRef(null),lock=useRef(false);
 const sync=(value)=>{setCart(value);id.current=value?.id||null;try{if(id.current)localStorage.setItem('bwb-cart',id.current);else localStorage.removeItem('bwb-cart');}catch{}};
 useEffect(()=>{let alive=true;if(!enabled){setLoading(false);return;}let saved;try{saved=localStorage.getItem('bwb-cart')}catch{};if(!saved){setLoading(false);return;}id.current=saved;request('get',{cartId:saved}).then(c=>{if(alive)sync(c)}).catch(()=>{if(alive)setError('Could not restore your cart. Please try again.')}).finally(()=>{if(alive)setLoading(false)});return()=>{alive=false}},[enabled]);
 const mutate=async(action,input)=>{if(lock.current||loading)return false;lock.current=true;setBusy(true);setError('');try{sync(await request(action,input));return true;}catch(e){setError(e.message);return false;}finally{lock.current=false;setBusy(false)}};
 async function add(variantId,quantity){setOpen(true);return mutate(id.current?'add':'create',{cartId:id.current,variantId,quantity});}
 async function change(lineId,quantity){return mutate(quantity===0?'remove':'update',{cartId:id.current,lineId,quantity});}
 async function checkout(){if(lock.current||!id.current)return;lock.current=true;setBusy(true);setError('');try{const latest=await request('get',{cartId:id.current});sync(latest);const url=safeCheckout(latest?.checkoutUrl);if(!url||!latest.totalQuantity)throw Error('Your cart is empty.');window.location.assign(url)}catch(e){setError(e.message)}finally{setBusy(false);lock.current=false}}
 return <Context.Provider value={{cart,open,setOpen,add,change,checkout,busy,loading,error,enabled}}>{children}<BagDrawer/></Context.Provider>;
}
function BagDrawer(){
 const {cart,open,setOpen,change,checkout,busy,error,enabled,loading}=useCart();const dialog=useRef(null);
 useEffect(()=>{const d=dialog.current;if(open&&!d.open)d.showModal();else if(!open&&d.open)d.close();},[open]);
 return <dialog id="shopping-cart" aria-label="Your cart" className="bag-dialog" ref={dialog} onCancel={()=>setOpen(false)} onClose={()=>setOpen(false)} onClick={e=>{if(e.target===dialog.current)setOpen(false)}}><div className="bag-inside"><div className="drawer-header"><h2>Your cart {cart?.totalQuantity? '('+cart.totalQuantity+')':''}</h2><button className="icon-btn" onClick={()=>setOpen(false)} aria-label="Close cart"><Icon name="close"/></button></div>
 {error&&<p className="notice" role="alert">{error}</p>}
 {loading?<p>Loading your cart…</p>:!!cart?.lines?.nodes.length?<><div className="bag-lines">{cart.lines.nodes.map(line=><article className="bag-line" key={line.id}>{line.merchandise.image?.url?<img src={line.merchandise.image.url} alt={line.merchandise.image.altText||line.merchandise.product.title}/>:<div className="cart-no-photo"><Icon name="tag" size={30}/><span>Image unavailable</span></div>}<div><Link href={'/products/'+line.merchandise.product.handle} onClick={()=>setOpen(false)}>{line.merchandise.product.title}</Link>{line.merchandise.title!=='Default Title'&&<p>{line.merchandise.title}</p>}<p>{money(line.cost.totalAmount)}</p><div className="quantity"><button aria-label="Decrease quantity" disabled={busy} onClick={()=>change(line.id,line.quantity-1)}><Icon name="minus" size={16}/></button><span>{line.quantity}</span><button aria-label="Increase quantity" disabled={busy||line.quantity>=99} onClick={()=>change(line.id,line.quantity+1)}><Icon name="plus" size={16}/></button><button className="remove" disabled={busy} onClick={()=>change(line.id,0)}>Remove</button></div></div></article>)}</div><div className="bag-footer"><div className="subtotal"><strong>Subtotal</strong><strong>{money(cart.cost.subtotalAmount)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="btn primary full" disabled={busy} onClick={checkout}>{busy?'Updating…':'Checkout'} <Icon name="arrow"/></button></div></>:<div className="empty-bag"><Icon name="bag" size={48}/><h3>Your cart is empty.</h3><p>{enabled?'Explore our boxing equipment.':'Online ordering is coming soon.'}</p><Link className="btn primary" href="/shop?category=gloves" onClick={()=>setOpen(false)}>Shop gloves <Icon name="arrow"/></Link></div>}
 </div></dialog>;
}
