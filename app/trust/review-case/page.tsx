import Link from "next/link";

const timeline = [
  ["09:42", "Upload received", "Original filename and checksum recorded."],
  ["09:43", "Automated checks", "Metadata parsed; one device-signature warning raised."],
  ["10:18", "Human review", "Visual continuity accepted; property release requested."],
  ["Open", "Creator action", "Upload the property release or remove the restricted angle."],
];

export default function ReviewCasePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
      <Link href="/trust" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">← Trust Studio</Link>
      <div className="mt-6 rounded-3xl border border-stone-200 bg-white p-7 shadow-sm sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><p className="text-sm font-medium text-stone-500">Case PS-DEMO-1042 · fictional</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">Regenerative vineyard at dawn</h1></div>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900">Needs creator action</span>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {[['Integrity','3 of 4 signals'],['Rights','1 item missing'],['Review SLA','6h remaining']].map(([a,b]) => <div key={a} className="rounded-2xl bg-stone-50 p-4"><p className="text-xs font-semibold uppercase tracking-wider text-stone-500">{a}</p><p className="mt-1 font-semibold text-stone-900">{b}</p></div>)}
        </div>
        <section className="mt-10"><h2 className="text-xl font-semibold">Review timeline</h2><ol className="mt-5 space-y-5 border-l border-stone-200 pl-6">{timeline.map(([time,title,detail]) => <li key={title}><p className="text-xs font-semibold text-emerald-700">{time}</p><h3 className="font-semibold text-stone-950">{title}</h3><p className="text-sm text-stone-600">{detail}</p></li>)}</ol></section>
        <section className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-5"><h2 className="font-semibold text-red-950">Publication gate</h2><p className="mt-1 text-sm leading-6 text-red-900">Blocked until the rights release is attached and reviewer sign-off is recorded. Proofstock never presents incomplete demo evidence as verified.</p></section>
      </div>
    </main>
  );
}
