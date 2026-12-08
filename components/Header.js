'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import LogoMark from './Logo';
import { CloseIcon, MenuIcon } from './Icons';
import { nav } from '@/data/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Закриваємо мобільне меню після переходу на іншу сторінку
  useEffect(() => setOpen(false), [pathname]);

  const isCurrent = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, '')));

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="logo">
          <LogoMark />
          <span>Рідний <span className="logo__accent">край</span></span>
        </Link>

        <button
          type="button"
          className="menu-btn"
          aria-label={open ? 'Закрити меню' : 'Відкрити меню'}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>

        <div id="main-menu" className={`header__menu${open ? ' is-open' : ''}`}>
          <nav className="nav" aria-label="Головне меню">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/kontakty/" className="btn btn--dark header__contact">Контакти</Link>
        </div>
      </div>
    </header>
  );
}
