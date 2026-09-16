import Link from "next/link";
import { TrustStudio } from "@/components/trust-studio/trust-studio";

const demoEvidence = [
  { id: "ev-01", label: "Original camera file", detail: "C2PA manifest present · device signer unverified in demo", status: "review" as const },
  { id: "ev-02", label: "Creator attestation", detail: "Signed by fictional creator Maya Chen", status: "ready" as const },
  { id: "ev-03", label: "Location support", detail: "Permit and blurred GPS region attached", status: "ready" as const },
  { id: "ev-04", label: "Rights release", detail: "Property release is missing", status: "blocked" as const },
];

export default function TrustPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">Trust Studio</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">Claims deserve receipts.</h1>
          <p className="mt-4 text-lg leading-8 text-stone-600">Assemble creator attestations, source files, rights records, and review notes into a portable proof package before footage is licensed.</p>
        </div>
        <Link href="/trust/review-case" className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900 hover:bg-stone-100">Open review case</Link>
      </div>
      <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-950"><strong>Fictional demo:</strong> names, evidence, signatures, and review outcomes shown here are illustrative and must not be treated as verified provenance.</div>
      <TrustStudio evidence={demoEvidence} />
    </main>
  );
}
