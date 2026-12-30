import {gloveSilhouettes} from '../lib/glove-silhouettes';
const photos={red:'red-strap',black:'black-lace',blue:'blue-strap'};
export default function CampaignGloves({tone,id,alt}){
 const source=photos[tone],path=gloveSilhouettes[tone==='red'?'red':source];
 return <svg className="campaign-gloves" viewBox="0 0 1 1" role="img" aria-label={alt}><defs><clipPath id={id} clipPathUnits="objectBoundingBox"><path d={path}/></clipPath></defs><image href={'/images/equipment/'+source+'.webp'} width="1" height="1" clipPath={'url(#'+id+')'}/></svg>
}