import Link from "next/link";
import type { ReactNode } from "react";

export function Mark() {
  return <Link className="mark" href="/" aria-label="Proofstock home"><span>PS</span>Proofstock</Link>;
}

export function Shell({ children }: { children: ReactNode }) {
  return <>
    <header className="site-header">
      <Mark />
      <nav aria-label="Primary">
        <Link href="/discover">Discover</Link>
        <Link href="/collections">Collections</Link>
        <Link href="/trust">Trust standard</Link>
        <Link href="/creators">For creators</Link>
      </nav>
      <Link className="quiet-button" href="/board">My board</Link>
    </header>
    <main>{children}</main>
    <footer className="site-footer">
      <Mark />
      <p>Context for creative work. A fictional product demonstration.</p>
      <span>© 2026 Proofstock demo · <Link href="/about">About</Link> · <Link href="/pricing">Pricing</Link></span>
    </footer>
  </>;
}
