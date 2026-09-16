"use client";
import Link from "next/link";
import {DemoNotice} from "@/components/commerce/DemoNotice";
import {useCreatorDraft} from "@/components/state/creator-draft";
export default function ConfirmationPage(){
 const [draft,,meta]=useCreatorDraft();
 return <main className="mx-auto max-w-2xl space-y-6 px-5 py-16"><p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Demo complete</p><h1 className="text-4xl font-black">{meta.hydrated&&draft.submittedAt?"Your pitch passed the prototype flow.":"No simulated submission found."}</h1><DemoNotice>Nothing was uploaded, published, reviewed, or sent. Your draft remains only in this browser’s local storage.</DemoNotice>{draft.submittedAt&&<section className="rounded-3xl border p-6"><p className="text-sm text-slate-500">{draft.symbol} · {draft.company}</p><p className="mt-2 font-bold">{draft.name}</p><p className="mt-4">{draft.thesis}</p></section>}<div className="flex gap-3"><Link href="/creators" className="rounded-full bg-slate-950 px-6 py-3 font-bold text-white">Creator directory</Link><Link href="/creators/submit" className="rounded-full border px-6 py-3 font-bold">Edit draft</Link></div></main>
}
