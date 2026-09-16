"use client";
import Link from "next/link";
import {DemoNotice} from "./DemoNotice";
import {demoIdeas,StockItem,useBoard,useCart} from "../state/commerce";
export function BoardClient(){
 const [board,setBoard,meta]=useBoard(); const [cart,setCart]=useCart();
 const add=(idea:StockItem)=>setCart(lines=>{const found=lines.find(x=>x.id===idea.id);return found?lines.map(x=>x.id===idea.id?{...x,quantity:x.quantity+1}:x):[...lines,{...idea,quantity:1}]});
 const toggle=(idea:StockItem)=>setBoard(items=>items.some(x=>x.id===idea.id)?items.filter(x=>x.id!==idea.id):[...items,idea]);
 return <main className="mx-auto max-w-6xl space-y-8 px-5 py-10">
  <header className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">Idea board</p><h1 className="text-4xl font-black">Research worth pressure-testing.</h1></div><Link href="/cart" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">Cart ({cart.reduce((n,x)=>n+x.quantity,0)})</Link></header>
  <DemoNotice/>
  <section className="grid gap-5 md:grid-cols-3">{demoIdeas.map(idea=>{const saved=board.some(x=>x.id===idea.id);return <article key={idea.id} className="flex flex-col rounded-3xl border bg-white p-6 shadow-sm">
   <div className="flex justify-between gap-3"><div><p className="text-2xl font-black">{idea.symbol}</p><p className="text-sm text-slate-500">{idea.company}</p></div><span className="h-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">{idea.conviction}</span></div>
   <p className="mt-5 flex-1 text-slate-700">{idea.thesis}</p><p className="mt-4 text-sm text-slate-500">By {idea.creator}</p><p className="mt-2 text-xl font-black">{"$"}{idea.price.toFixed(2)}</p>
   <div className="mt-5 grid grid-cols-2 gap-2"><button onClick={()=>toggle(idea)} className="rounded-xl border px-3 py-2 text-sm font-bold">{saved?"Remove":"Save idea"}</button><button onClick={()=>add(idea)} className="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-bold text-white">Add to cart</button></div>
  </article>})}</section>{meta.hydrated&&<p className="text-sm text-slate-500">{board.length} ideas saved on this device.</p>}
 </main>
}
