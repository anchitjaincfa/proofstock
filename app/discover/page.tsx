import type { Metadata } from "next";
import { AssetGrid } from "@/components/discovery";
import { assets } from "@/lib/fixtures";
export const metadata: Metadata = { title: "Discover" };
export default function DiscoverPage(){ return <section className="page-shell"><header className="page-intro"><span className="eyebrow">The living archive</span><h1>Work worth looking at <em>twice.</em></h1><p>Independent visual practices, presented with their context intact. All people and works shown here are fictional demo fixtures.</p></header><div className="filter-row"><span>All work <b>{String(assets.length).padStart(2,"0")}</b></span><span>Image</span><span>Systems</span><span>Research</span></div><AssetGrid assets={assets}/></section>; }
