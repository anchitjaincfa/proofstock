"use client";
import Link from "next/link";
import {DemoNotice} from "./DemoNotice";
import {useCart} from "../state/commerce";
export function CartClient(){
 const [cart,setCart,meta]=useCart(); const subtotal=cart.reduce((n,x)=>n+x.price*x.quantity,0);
 const quantity=(id:string,next:number)=>setCart(lines=>next<1?lines.filter(x=>x.id!==id):lines.map(x=>x.id===id?{...x,quantity:next}:x));
 if(meta.hydrated&&!cart.length)return <main className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-center"><h1 className="text-4xl font-black">Your cart is empty.</h1><p className="text-slate-600">Choose an independent research brief from the idea board.</p><Link href="/board" className="inline-block rounded-full bg-slate-950 px-6 py-3 font-bold text-white">Browse ideas</Link></main>;
 return <main className="mx-auto max-w-4xl space-y-8 px-5 py-10"><div><p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Cart</p><h1 className="text-4xl font-black">Your research bundle</h1></div><DemoNotice>Checkout is simulated. No card details are collected and no charge is made.</DemoNotice>
  <section className="space-y-3">{cart.map(line=><article key={line.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5"><div><p className="font-black">{line.symbol} · {line.company}</p><p className="text-sm text-slate-500">Research brief by {line.creator}</p></div><div className="flex items-center gap-3"><button aria-label={"Decrease "+line.symbol} onClick={()=>quantity(line.id,line.quantity-1)} className="h-9 w-9 rounded-full border">−</button><span>{line.quantity}</span><button aria-label={"Increase "+line.symbol} onClick={()=>quantity(line.id,line.quantity+1)} className="h-9 w-9 rounded-full border">+</button><span className="w-20 text-right font-bold">{"$"}{(line.price*line.quantity).toFixed(2)}</span></div></article>)}</section>
  <div className="flex items-center justify-between border-t pt-6"><div><p className="text-sm text-slate-500">Subtotal</p><p className="text-3xl font-black">{"$"}{subtotal.toFixed(2)}</p></div><Link href="/checkout" aria-disabled={!cart.length} className="rounded-full bg-emerald-600 px-7 py-3 font-bold text-white">Demo checkout</Link></div>
 </main>
}
