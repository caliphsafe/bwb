import './globals.css';
import './fight-campaign.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {CartProvider} from '../components/Cart';
import {configured} from '../lib/shopify';
const origin=process.env.NEXT_PUBLIC_SITE_URL||'https://www.bodyworkboxing.net';
export const viewport={width:'device-width',initialScale:1,viewportFit:'cover'};
export const metadata={metadataBase:new URL(origin),title:{default:'Body Work Boxing | Boxing Equipment & Plymouth Gym',template:'%s | Body Work Boxing'},description:'Shop Body Work Boxing gloves and focus mitts and discover adult, kids and private boxing training in Plymouth, Massachusetts.',openGraph:{type:'website',siteName:'Body Work Boxing',images:['/images/equipment/red-strap.webp']},icons:{icon:'/icon.svg'}};
const accountUrl=(()=>{try{const u=new URL(process.env.SHOPIFY_CUSTOMER_ACCOUNT_URL||'');return configured&&u.protocol==='https:'?u.href:null}catch{return null}})();
const businessSchema={"@context":"https://schema.org","@type":"SportsActivityLocation",name:"Body Work Boxing",url:origin,telephone:"+1-508-284-9295",email:"bodyworkboxing@gmail.com",address:{"@type":"PostalAddress",streetAddress:"102 Hedges Pond Road",addressLocality:"Plymouth",addressRegion:"MA",postalCode:"02360",addressCountry:"US"},image:origin+"/images/brand.png"};
export default function Layout({children}){return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(businessSchema).replace(/</g,"\\u003c")}}/><a className="skip-link" href="#main">Skip to content</a><CartProvider enabled={configured}><Header accountUrl={accountUrl}/><main id="main">{children}</main><Footer accountUrl={accountUrl}/></CartProvider></body></html>}
