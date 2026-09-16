"use client";
import type { Asset } from "@/lib/contracts";
import { assets } from "@/lib/fixtures";
import { usePersistentState } from "./use-persistent-state";

export type CommerceItem = { id:string; symbol:string; company:string; thesis:string; price:number; creator:string; conviction:"Standard license"|"Extended license"; asset:Asset };
export type CartLine = CommerceItem & { quantity:number };
export type Receipt = { id:string; createdAt:string; email:string; subtotal:number; total:number; lines:CartLine[] };

export const demoIdeas: CommerceItem[] = assets.map((asset,index)=>({
  id:asset.id,
  symbol:asset.edition,
  company:asset.title,
  thesis:asset.description,
  price:index === 0 ? 149 : 199 + index * 50,
  creator:asset.creator.name,
  conviction:index === 0 ? "Standard license" : "Extended license",
  asset
}));
export const useBoard=()=>usePersistentState<CommerceItem[]>("proofstock.board.v1",demoIdeas.slice(0,2));
export const useCart=()=>usePersistentState<CartLine[]>("proofstock.cart.v1",[]);
export const useLatestReceipt=()=>usePersistentState<Receipt|null>("proofstock.receipt.v1",null);
