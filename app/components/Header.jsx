'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { company, nav } from '../data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="header">
      <div className="topbar">
        <div className="wrap">
          <span>{company.tagline}</span>
          <span>Recognised under Ministry of AYUSH</span>
          <span>Pan India Delivery</span>
        </div>
      </div>
      <div className="wrap mainbar">
        <Link href="/" className="brand">
          <img src="/logo-mark.png" alt="" />
          <span><strong>{company.name}</strong><small>Private Limited</small></span>
        </Link>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="sr">Menu</span>☰
        </button>
        <nav id="menu" className={open ? 'open' : ''}>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={
                    path === item.href
                    || path === item.href.replace(/\/$/, '')
                    || (item.href !== '/' && path.startsWith(item.href))
                      ? 'active'
                      : ''
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}{item.children && ' ▾'}
                </Link>
                {item.children && (
                  <ul className="dropdown">
                    {item.children.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/products/#${c.slug}`} onClick={() => setOpen(false)}>{c.name}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
