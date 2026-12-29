'use client';
import {useState} from 'react';
import Link from 'next/link';
import Icon from './Icon';
const choices=[{name:'Heavy bag',text:'Look for a secure fit with your hand wraps on. Ask your coach which glove weight suits your bag sessions.'},{name:'Sparring',text:'Confirm the required glove weight and padding with your gym before sparring. Your coach can help you choose.'},{name:'First pair',text:'Start with your coach’s advice on weight, fit and closure. Try gloves with your hand wraps on if possible.'}];
export default function CornerGuide(){const [active,setActive]=useState(0);return <section id="glove-guide" className="arena-guide"><div className="arena-guide-left"><h2>Find your<br/>gloves.</h2><div className="arena-guide-options" aria-label="Training type">{choices.map((c,i)=><button type="button" key={c.name} aria-pressed={i===active} onClick={()=>setActive(i)}>{c.name}<Icon name="arrow"/></button>)}</div></div><div className="arena-guide-answer" aria-live="polite"><Icon name="star" size={48}/><h3>{choices[active].name}</h3><p>{choices[active].text}</p><Link href="/contact" className="btn outline-light">Ask a coach <Icon name="arrow"/></Link></div></section>}
