import type { Asset, ReceiptMode } from "@/lib/contracts";

export function TrustReceipt({ asset, mode = "published" }: { asset: Asset; mode?: ReceiptMode }) {
  const author = mode === "author";
  return <aside className="receipt" aria-label={`${author ? "Author preview" : "Published"} trust receipt`}>
    <div className="receipt-head"><div><span className="eyebrow">Trust receipt</span><h2>{author ? "Ready to publish" : "Source context"}</h2></div><span className={`status ${author ? "draft" : "live"}`}>{author ? "Author preview" : "Published"}</span></div>
    <dl className="receipt-facts"><div><dt>Creator</dt><dd>{asset.creator.name}<small>{asset.creator.handle}</small></dd></div><div><dt>Fingerprint</dt><dd className="mono">{asset.fingerprint}</dd></div><div><dt>Usage</dt><dd>{asset.license}</dd></div><div><dt>Edition</dt><dd>{asset.edition}</dd></div></dl>
    <ol className="receipt-timeline">{asset.provenance.map((event,index)=><li key={event.label}><span className="timeline-dot">{index+1}</span><div><strong>{event.label}</strong><p>{event.detail}</p></div><time>{event.at}</time></li>)}</ol>
    <p className="receipt-note">Proofstock records creator-provided context for this fictional demo. It is not identity verification, legal certification, or a guarantee of ownership.</p>
  </aside>;
}
