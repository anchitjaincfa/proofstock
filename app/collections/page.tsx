import type { Metadata } from "next";
import Link from "next/link";
import { AssetArtwork } from "@/components/discovery";
import { assetsFor, collections } from "@/lib/fixtures";
export const metadata: Metadata = { title: "Collections" };
export default function CollectionsPage(){ return <section className="page-shell"><header className="page-intro"><span className="eyebrow">Curated issues</span><h1>Ideas, gathered <em>with intent.</em></h1><p>Small constellations of work organized around a question—not an algorithm.</p></header><div className="collection-list">{collections.map((collection,index)=>{const works=assetsFor(collection.assetIds); return <Link className="collection-row" href={`/collections/${collection.slug}`} key={collection.slug}><span className="collection-number">0{index+1}</span><div><span className="eyebrow">{collection.issue}</span><h2>{collection.title}</h2><p>{collection.thesis}</p></div><div className="collection-thumbs">{works.map((asset)=><AssetArtwork key={asset.id} asset={asset}/>)}</div><span className="arrow">↗</span></Link>})}</div></section>; }
