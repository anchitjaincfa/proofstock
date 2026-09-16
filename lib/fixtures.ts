import type { Asset, Collection } from "@/lib/contracts";

export const assets: Asset[] = [
  {
    id: "ps-001", title: "Violet Relay", edition: "01 / 12", medium: "Procedural still", year: 2026,
    creator: { name: "Mara Venn", handle: "@maravenn", role: "Computational artist" },
    collection: "Signals After Dark", collectionSlug: "signals-after-dark", palette: "linear-gradient(135deg,#291b4c 0%,#8f64ff 45%,#ef9e72 100%)", accent: "#a789ff",
    description: "A fictional study in delayed light: synthetic color fields are folded until their edges begin to resemble remembered architecture.",
    fingerprint: "7F2A…91D4", license: "Editorial display · Demo license", publishedAt: "September 12, 2026", dimensions: "4200 × 5600 px", tags: ["procedural", "light", "liminal"],
    provenance: [{label:"Source fixed",detail:"Master file fingerprinted",at:"09:14"},{label:"Context added",detail:"Artist notes attached",at:"09:21"},{label:"Published",detail:"Demo receipt made public",at:"09:26"}]
  },
  {
    id: "ps-002", title: "Soft Infrastructure", edition: "03 / 20", medium: "Digital collage", year: 2026,
    creator: { name: "Ivo North", handle: "@ivonorth", role: "Image maker" },
    collection: "Signals After Dark", collectionSlug: "signals-after-dark", palette: "linear-gradient(145deg,#092b31,#4da6a0 52%,#d7d09c)", accent: "#6fd3ca",
    description: "An imagined civic system made of moss, scaffolds, and translucent maps, composed as an editorial meditation on repair.",
    fingerprint: "A81C…05BE", license: "Editorial display · Demo license", publishedAt: "September 10, 2026", dimensions: "5000 × 3333 px", tags: ["collage", "systems", "ecology"],
    provenance: [{label:"Source fixed",detail:"Composite fingerprinted",at:"16:02"},{label:"Context added",detail:"Process note attached",at:"16:11"},{label:"Published",detail:"Demo receipt made public",at:"16:18"}]
  },
  {
    id: "ps-003", title: "Weather Archive No. 6", edition: "06 / 08", medium: "Generative photograph", year: 2025,
    creator: { name: "Nia Sol", handle: "@niasol", role: "Visual researcher" },
    collection: "Tender Evidence", collectionSlug: "tender-evidence", palette: "linear-gradient(160deg,#513323,#d8805a 42%,#eee0ce 43%,#879b9f)", accent: "#ef9a72",
    description: "A fictional field image recomposed from atmospheric fragments, asking what a photograph proves when weather is its only witness.",
    fingerprint: "1BE9…C442", license: "Editorial display · Demo license", publishedAt: "August 28, 2026", dimensions: "4800 × 6000 px", tags: ["weather", "archive", "photography"],
    provenance: [{label:"Source fixed",detail:"Image fingerprinted",at:"11:40"},{label:"Context added",detail:"Field log attached",at:"11:52"},{label:"Published",detail:"Demo receipt made public",at:"12:03"}]
  },
  {
    id: "ps-004", title: "Index of Almosts", edition: "Open edition", medium: "Typographic system", year: 2026,
    creator: { name: "Nia Sol", handle: "@niasol", role: "Visual researcher" },
    collection: "Tender Evidence", collectionSlug: "tender-evidence", palette: "repeating-linear-gradient(105deg,#e8d9c4 0 14px,#20201f 15px 17px,#b8c2ad 18px 40px)", accent: "#d8e6be",
    description: "A catalog of fictional near-events set as a shifting typographic landscape, where omissions become the primary record.",
    fingerprint: "55D0…ED17", license: "Editorial display · Demo license", publishedAt: "August 24, 2026", dimensions: "3600 × 4800 px", tags: ["type", "index", "memory"],
    provenance: [{label:"Source fixed",detail:"Export fingerprinted",at:"08:08"},{label:"Context added",detail:"Edition terms attached",at:"08:17"},{label:"Published",detail:"Demo receipt made public",at:"08:22"}]
  }
];

export const collections: Collection[] = [
  { slug: "signals-after-dark", title: "Signals After Dark", curator: "Proofstock Studio", issue: "Issue 01 · September 2026", thesis: "Four practices for seeing what only becomes legible after the obvious signal disappears.", assetIds: ["ps-001", "ps-002"] },
  { slug: "tender-evidence", title: "Tender Evidence", curator: "Proofstock Studio", issue: "Issue 02 · August 2026", thesis: "Records that refuse certainty, gathered around weather, memory, and the productive gap.", assetIds: ["ps-003", "ps-004"] }
];

export const getAsset = (id: string) => assets.find((asset) => asset.id === id);
export const getCollection = (slug: string) => collections.find((collection) => collection.slug === slug);
export const assetsFor = (ids: string[]) => ids.map(getAsset).filter((asset): asset is Asset => Boolean(asset));
