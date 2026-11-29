import Link from 'next/link';
import type { ReactNode } from 'react';
import { LEGAL_VERSION } from '@parakh/shared';
import { Brand } from './app-shell';
import { BackButton } from './back-button';

export const LEGAL_LINKS = [
  { href: '/terms/', label: 'Terms' },
  { href: '/privacy/', label: 'Privacy' },
  { href: '/refund-policy/', label: 'Refund policy' },
  { href: '/contact/', label: 'Contact' },
];

/** Signed-out page frame for the static legal pages. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="public">
      <header className="public-bar">
        <Brand />
        <BackButton homeLabel="Back" />
      </header>
      <main className="page legal">
        <h1>{title}</h1>
        <p className="muted">
          Version {LEGAL_VERSION}
          {updated ? `, ${updated}` : ''}
        </p>
        {children}
      </main>
    </div>
  );
}

/** Links to every legal page; used as the footer on public pages and under the legal pages. */
export function SiteLinks() {
  return (
    <nav className="site-links" aria-label="Legal">
      {LEGAL_LINKS.map((l) => (
        <Link key={l.href} href={l.href}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
