import {configured,cartOperation} from '../../../lib/shopify.js';
import {validateCartInput} from '../../../lib/commerce.js';
import {NextResponse} from 'next/server';
export const dynamic='force-dynamic';
const reply=(value,status=200)=>NextResponse.json(value,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(req) {
 if(!configured)return reply({error:'Online ordering is not available yet.'},503);
 try{
 const origin=req.headers.get('origin'); if(origin && new URL(origin).host!==req.nextUrl.host) return reply({error:'Invalid origin.'},403);
 const raw=await req.text(); if(raw.length>6000)return reply({error:'Request too large.'},413);
 const {action,input={}}=JSON.parse(raw);
 if(!validateCartInput(action,input))return reply({error:'Invalid cart request.'},400);
 const ip=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
 return reply({cart:await cartOperation(action,input,ip)});
 }catch(error){return reply({error:error.message||'Unable to update the bag.'},400);}
}
