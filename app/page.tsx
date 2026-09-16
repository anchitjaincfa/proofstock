import Link from "next/link";
import { AssetCard } from "@/components/discovery";
import { assets } from "@/lib/fixtures";

export default function HomePage() { return <>
  <section className="hero"><div className="hero-copy"><span className="eyebrow">Creative work, with context</span><h1>The story behind the image belongs <em>beside it.</em></h1><p>Proofstock is a fictional editorial platform for discovering visual work with clear creator context, intent, and a readable trail of provenance.</p><div className="hero-actions"><Link className="primary-button" href="/discover">Enter the archive</Link><Link className="text-link" href="/collections">Browse curated issues →</Link></div></div><div className="hero-stack"><div className="stack-label"><span>New signal</span><b>01 / 04</b></div><AssetCard asset={assets[0]} priority/></div></section>
  <section className="principles"><span className="eyebrow">A more legible image culture</span><div className="principle-grid"><h2>Not another feed.<br/>A slower record.</h2><p>Look beyond the thumbnail. Each work travels with its maker, declared usage, process notes, and a plain-language receipt.</p><p>Browse by editorial collection instead of engagement. The archive is designed for attention, not velocity.</p></div></section>
  <section className="feature-band"><div><span className="eyebrow light">The proof is readable</span><h2>Context should not require a forensic lab.</h2></div><div className="mini-receipt"><span>01</span><p><b>Creator named</b><br/>Attribution stays visible.</p><span>02</span><p><b>Source fixed</b><br/>A fingerprint marks the file.</p><span>03</span><p><b>Terms stated</b><br/>Usage is written plainly.</p></div></section>
</>; }
