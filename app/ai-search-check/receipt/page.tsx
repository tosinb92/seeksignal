import Link from 'next/link';
import { cookies } from 'next/headers';
import { getSessionUser } from '../../../lib/auth/session';
import { commerce, paidEnabled } from '../../../lib/search-check/server';
export const metadata={title:'AI Search Check receipt | SeekSignal',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default async function Receipt({searchParams}:{searchParams:Promise<{session_id?:string}>}){const p=await searchParams;const user=await getSessionUser();if(!paidEnabled()||!user?.id||!p.session_id)return <main className="shell"><h1>Receipt unavailable</h1><Link href="/login">Sign in →</Link></main>;try{const claim=(await cookies()).get('seekcheck_claim')?.value||'';const r=await commerce().receipt({id:p.session_id,claim,memberId:user.id});return <main className="shell"><h1>Payment confirmed · £79</h1><p>{r.status==='fulfilled'?'Your report has been marked as delivered.':'Your AI Search Check is queued for review. We will agree the buyer questions and deliver within two working days after scope confirmation.'}</p><p>Website: {r.domain}</p><p>Order reference: {r.id}</p><Link href="/app">Return to workspace →</Link></main>}catch{return <main className="shell"><h1>Payment not yet verified</h1><p>Refresh in the purchase browser or contact support if payment has been taken.</p></main>}}
