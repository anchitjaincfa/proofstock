import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export function GET(){ return NextResponse.json({ ok: true, service: "proofstock", demo: true, timestamp: new Date().toISOString() }); }
