import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetGrid } from "@/components/discovery";
import { assetsFor, collections, getCollection } from "@/lib/fixtures";
export function generateStaticParams(){ return collections.map(({slug})=>({slug})); }
export function generateMetadata({params}:{params:{slug:string}}): Metadata { const collection=getCollection(params.slug); return { title: collection?.title ?? "Collection" }; }
export default function CollectionPage({params}:{params:{slug:string}}){ const collection=getCollection(params.slug); if(!collection) notFound(); const works=assetsFor(collection.assetIds); return <section className="page-shell"><header className="collection-hero"><div><span className="eyebrow">{collection.issue}</span><h1>{collection.title}</h1></div><div><p>{collection.thesis}</p><small>Curated by {collection.curator} · Fictional demo collection</small></div></header><AssetGrid assets={works}/></section>; }
