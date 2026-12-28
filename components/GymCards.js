import Link from 'next/link';
import Icon from './Icon';
import {programs} from '../lib/content';
export default function GymCards(){return <div className="gym-cards">{programs.map(p=><Link key={p.slug} href={'/'+p.slug} className="gym-card"><div className="gym-image"><img src={p.image} alt={p.alt} loading="lazy"/></div><div className="gym-card-text"><div><h3>{p.title}</h3><p>{p.ages}</p></div><Icon name="arrow"/></div></Link>)}</div>}
