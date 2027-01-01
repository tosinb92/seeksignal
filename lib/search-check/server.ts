import 'server-only';
import { cookies } from 'next/headers';
import { getSessionUser } from '../auth/session';
import { supabaseRest } from '../supabase/rest';
import { createCommerce } from './commerce.mjs';
export const paidEnabled=()=>process.env.SEEKCHECK_PAID_ENABLED==='true' && ['test','live'].includes(process.env.SEEKCHECK_STRIPE_MODE||'');
export const commerce=()=>createCommerce({product:'seek',env:process.env});
export function allowedOrigin(origin:string){if(process.env.SEEKCHECK_STRIPE_MODE==='live')return origin==='https://seek-signal.com';return origin==='http://localhost:8787'||(origin===process.env.SEEKCHECK_PREVIEW_ORIGIN&&/^https:\/\/seeksignal-[a-zA-Z0-9-]+-team-tosin\.vercel\.app$/.test(origin));}
export async function isGrowthAdmin(){const user=await getSessionUser();const token=(await cookies()).get('ss_access_token')?.value;if(!user?.id||!token)return false;const r=await supabaseRest('/rest/v1/rpc/is_growth_hq_admin',{method:'POST',body:'{}'},token);return r.ok&&await r.json().catch(()=>false)===true;}
export function validatedWebsite(raw:string){try{const u=new URL(raw);if(!['https:','http:'].includes(u.protocol)||u.username||u.password||!u.hostname.includes('.')||u.hostname.endsWith('.local')||u.hostname==='localhost'||/^\d+(\.\d+){3}$/.test(u.hostname))return '';u.hash='';return u.toString().length<=220?u.toString():''}catch{return ''}}
