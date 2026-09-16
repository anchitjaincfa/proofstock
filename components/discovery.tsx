import Link from "next/link";
import type { Asset } from "@/lib/contracts";

export function AssetArtwork({ asset, large = false }: { asset: Asset; large?: boolean }) {
  return <div className={large ? "artwork artwork-large" : "artwork"} style={{ background: asset.palette }} role="img" aria-label={`Abstract preview for ${asset.title}`}><span className="art-index">{asset.id.replace("ps-","")}</span><span className="art-grain"/></div>;
}

export function AssetCard({ asset, priority = false }: { asset: Asset; priority?: boolean }) {
  return <article className={priority ? "asset-card priority" : "asset-card"}><Link href={`/asset/${asset.id}`}><AssetArtwork asset={asset}/><div className="asset-card-copy"><div><h3>{asset.title}</h3><p>{asset.creator.name} · {asset.year}</p></div><span className="edition">{asset.edition}</span></div></Link></article>;
}

export function AssetGrid({ assets }: { assets: Asset[] }) { return <div className="asset-grid">{assets.map((asset,index)=><AssetCard key={asset.id} asset={asset} priority={index===0}/>)}</div>; }
