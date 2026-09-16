"use client";
import { usePersistentState } from "./use-persistent-state";
export type StockItem = { id:string; symbol:string; company:string; thesis:string; price:number; creator:string; conviction:"Watch"|"Buy"|"Strong buy" };
export type CartLine = StockItem & { quantity:number };
export type Receipt = { id:string; createdAt:string; email:string; subtotal:number; total:number; lines:CartLine[] };
export const demoIdeas: StockItem[] = [
 {id:"nvda-ai",symbol:"NVDA",company:"NVIDIA",thesis:"AI infrastructure demand with expanding software leverage.",price:12,creator:"Maya Chen",conviction:"Strong buy"},
 {id:"meli-latam",symbol:"MELI",company:"MercadoLibre",thesis:"Commerce and fintech flywheel across underpenetrated Latin America.",price:9,creator:"Diego Ruiz",conviction:"Buy"},
 {id:"cost-quality",symbol:"COST",company:"Costco",thesis:"Membership economics and durable customer loyalty.",price:7,creator:"Priya Shah",conviction:"Watch"}
];
export const useBoard=()=>usePersistentState<StockItem[]>("proofstock.board.v1",demoIdeas.slice(0,2));
export const useCart=()=>usePersistentState<CartLine[]>("proofstock.cart.v1",[]);
export const useLatestReceipt=()=>usePersistentState<Receipt|null>("proofstock.receipt.v1",null);
