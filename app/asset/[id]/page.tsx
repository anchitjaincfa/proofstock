import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AssetArtwork } from "@/components/discovery";
import { AssetActions } from "@/components/commerce/AssetActions";
import { TrustReceipt } from "@/components/trust-receipt";
import { assets, getAsset } from "@/lib/fixtures";
export function generateStaticParams(){ return assets.map(({id})=>({id})); }
export function generateMetadata({params}:{params:{id:string}}): Metadata { const asset=getAsset(params.id); return { title: asset?.title ?? "Work" }; }
export default function AssetPage({params}:{params:{id:string}}){ const asset=getAsset(params.id); if(!asset) notFound(); return <section className="asset-page"><div className="asset-stage"><Link className="back-link" href="/discover">← Back to archive</Link><AssetArtwork asset={asset} large/><div className="asset-caption"><span>{asset.medium}</span><span>{asset.dimensions}</span><span>{asset.year}</span></div></div><div className="asset-detail"><span className="eyebrow">{asset.collection}</span><h1>{asset.title}</h1><p className="byline">by <b>{asset.creator.name}</b> · {asset.creator.role}</p><p className="description">{asset.description}</p><div className="tag-list">{asset.tags.map(tag=><span key={tag}>{tag}</span>)}</div><TrustReceipt asset={asset}/><AssetActions assetId={asset.id}/></div></section>; }
