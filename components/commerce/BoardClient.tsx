"use client";
import Link from "next/link";
import {DemoNotice} from "./DemoNotice";
import {demoIdeas,CommerceItem,useBoard,useCart} from "../state/commerce";
export function BoardClient(){
 const [board,setBoard,meta]=useBoard(); const [cart,setCart]=useCart();
 const add=(edition:CommerceItem)=>setCart(lines=>{const found=lines.find(x=>x.id===edition.id);return found?lines.map(x=>x.id===edition.id?{...x,quantity:x.quantity+1}:x):[...lines,{...edition,quantity:1}]});
 const toggle=(edition:CommerceItem)=>setBoard(items=>items.some(x=>x.id===edition.id)?items.filter(x=>x.id!==edition.id):[...items,edition]);
 return <section className="mx-auto max-w-6xl space-y-8 px-5 py-10">
  <header className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">Collector board</p><h1 className="text-4xl font-black">Editions worth collecting.</h1></div><Link href="/cart" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">Cart ({cart.reduce((n,x)=>n+x.quantity,0)})</Link></header>
  <DemoNotice/>
  <section className="grid gap-5 md:grid-cols-3">{demoIdeas.map(edition=>{const saved=board.some(x=>x.id===edition.id);return <article key={edition.id} className="flex flex-col rounded-3xl border bg-white p-6 shadow-sm">
   <div className="flex justify-between gap-3"><div><p className="text-2xl font-black">{edition.symbol}</p><p className="text-sm text-slate-500">{edition.company}</p></div><span className="h-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">{edition.conviction}</span></div>
   <p className="mt-5 flex-1 text-slate-700">{edition.thesis}</p><p className="mt-4 text-sm text-slate-500">By {edition.creator}</p><p className="mt-2 text-xl font-black">{"$"}{edition.price.toFixed(2)}</p>
   <div className="mt-5 grid grid-cols-2 gap-2"><button onClick={()=>toggle(edition)} className="rounded-xl border px-3 py-2 text-sm font-bold">{saved?"Remove":"Save edition"}</button><button onClick={()=>add(edition)} className="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-bold text-white">Add to cart</button></div>
  </article>})}</section>{meta.hydrated&&<p className="text-sm text-slate-500">{board.length} editions saved on this device.</p>}
 </section>
}