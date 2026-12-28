import Link from 'next/link';
import Icon from '../../components/Icon';
import {articles} from '../../lib/content';
export const metadata={title:'Boxing resources',alternates:{canonical:'/articles'}};
export default function Articles(){return <><div className="page-hero"><div className="wrap"><h1>Boxing resources</h1></div></div><section className="wrap article-grid">{articles.map(a=><Link key={a.slug} href={'/articles/'+a.slug} className="gym-card"><div className="gym-image"><img src={a.image} alt="Body Work Boxing gym"/></div><div className="gym-card-text"><div><h3>{a.title}</h3><p>{a.intro}</p></div><Icon name="arrow"/></div></Link>)}</section></>}
