export type ReceiptMode = "published" | "author";

export type ProvenanceEvent = {
  label: string;
  detail: string;
  at: string;
};

export type Creator = {
  name: string;
  handle: string;
  role: string;
};

export type Asset = {
  id: string;
  title: string;
  edition: string;
  medium: string;
  year: number;
  creator: Creator;
  collection: string;
  collectionSlug: string;
  palette: string;
  accent: string;
  description: string;
  fingerprint: string;
  license: string;
  publishedAt: string;
  dimensions: string;
  tags: string[];
  provenance: ProvenanceEvent[];
};

export type Collection = {
  slug: string;
  title: string;
  curator: string;
  thesis: string;
  issue: string;
  assetIds: string[];
};
