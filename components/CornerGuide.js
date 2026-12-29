'use client';
import {useState} from 'react';
import Icon from './Icon';
const options=[
 ['Heavy bag','For bag work and pad sessions, ask your coach about the appropriate glove weight and wrist support for your training.'],
 ['Sparring','Sparring glove weight and padding should meet your gym’s requirements. Confirm the right fit with your coach before training.'],
 ['Getting started','New to boxing? A coach can help you select a suitable weight, fit and hand wraps for your first sessions.']
];
export default function CornerGuide(){const [selected,setSelected]=useState(0);return <div className="training-guide"><div className="guide-options" aria-label="Training type">{options.map(([label],i)=><button key={label} type="button" onClick={()=>setSelected(i)} aria-pressed={selected===i}>{label}<Icon name={selected===i?'minus':'plus'} size={19}/></button>)}</div><p className="guide-copy" aria-live="polite">{options[selected][1]}</p></div>}
