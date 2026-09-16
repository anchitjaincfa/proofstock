"use client";
import Link from "next/link";
import { demoIdeas, useBoard, useCart } from "@/components/state/commerce";

export function AssetActions({ assetId }: { assetId: string }) {
  const item = demoIdeas.find((candidate) => candidate.id === assetId);
  const [board, setBoard] = useBoard();
  const [cart, setCart] = useCart();
  if (!item) return null;
  const saved = board.some((entry) => entry.id === item.id);
  const inCart = cart.some((entry) => entry.id === item.id);
  const toggleBoard = () => setBoard((items) => saved ? items.filter((entry) => entry.id !== item.id) : [...items, item]);
  const addToCart = () => setCart((items) => inCart ? items : [...items, { ...item, quantity: 1 }]);
  return <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm" aria-label="Demo licensing actions">
    <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Demo license</p>
    <div className="mt-2 flex items-end justify-between gap-4"><div><strong className="text-2xl">${item.price}</strong><p className="text-sm text-slate-500">{item.conviction} · no real charge</p></div><Link href="/cart" className="text-sm font-bold underline">Cart ({cart.length})</Link></div>
    <div className="mt-4 grid grid-cols-2 gap-3"><button type="button" onClick={toggleBoard} className="rounded-full border border-slate-300 px-4 py-3 text-sm font-bold">{saved ? "Remove from board" : "Save to board"}</button><button type="button" onClick={addToCart} className="rounded-full bg-slate-950 px-4 py-3 text-sm font-bold text-white">{inCart ? "Added to cart" : "Add demo license"}</button></div>
  </section>;
}
