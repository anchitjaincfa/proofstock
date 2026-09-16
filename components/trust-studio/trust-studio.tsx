"use client";
import { useMemo, useState } from "react";
import { EvidenceChecklist, type EvidenceRow } from "./evidence-checklist";
import { RedactionControls } from "./redaction-controls";

type Props={evidence:EvidenceRow[]};
export function TrustStudio({evidence}:Props){
 const [ack,setAck]=useState(false); const [redacted,setRedacted]=useState(true);
 const blocked=useMemo(()=>evidence.some(e=>e.status==='blocked')||!ack||!redacted,[evidence,ack,redacted]);
 return <div className="grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
  <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-medium text-stone-500">Draft receipt · PS-DEMO-1042</p><h2 className="mt-1 text-2xl font-semibold">Regenerative vineyard at dawn</h2></div><span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">Not published</span></div><EvidenceChecklist evidence={evidence}/></section>
  <aside className="space-y-6"><RedactionControls checked={redacted} onChange={setRedacted}/><div className="rounded-3xl border border-stone-200 bg-white p-6"><h2 className="font-semibold">Publisher attestation</h2><label className="mt-4 flex cursor-pointer gap-3 text-sm leading-6 text-stone-700"><input type="checkbox" checked={ack} onChange={e=>setAck(e.target.checked)} className="mt-1 h-4 w-4 accent-emerald-700"/><span>I reviewed the supplied evidence and understand this demo receipt is not independent certification.</span></label><button disabled={blocked} className="mt-5 w-full rounded-full bg-emerald-800 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-stone-300">{blocked?'Publication blocked':'Publish receipt'}</button><p className="mt-3 text-xs leading-5 text-stone-500">All blocking evidence, redactions, and attestations must pass. This demo button does not publish or persist data.</p></div></aside>
 </div>;
}
