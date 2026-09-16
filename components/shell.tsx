import Link from "next/link";
import type { ReactNode } from "react";

export function Mark() { return <Link className="mark" href="/" aria-label="Proofstock home"><span>PS</span>Proofstock</Link>; }

export function Shell({ children }: { children: ReactNode }) {
  return <><header className="site-header"><Mark/><nav aria-label="Primary"><Link href="/discover">Discover</Link><Link href="/collections">Collections</Link><a href="https://github.com/anchitjaincfa/proofstock">About the demo</a></nav><Link className="quiet-button" href="/asset/ps-001">View a receipt</Link></header><main>{children}</main><footer className="site-footer"><Mark/><p>Context for creative work. A fictional product demonstration.</p><span>© 2026 Proofstock demo</span></footer></>;
}
