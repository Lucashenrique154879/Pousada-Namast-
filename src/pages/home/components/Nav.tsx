import { useState } from 'react';
import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { navItems } from '@/mocks/content';
import { scrollToChapterProgress } from '@/hooks/useChapterEngine';

export default function Nav() {
  const [open, setOpen] = useState(false);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string, progress: number) => {
    setOpen(false);
    e.preventDefault();
    if (progress >= 0) { scrollToChapterProgress(progress); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const links = navItems.map((n) => (
    n.to
      ? <Link key={n.id} to={n.to} onClick={() => setOpen(false)}>{n.label}</Link>
      : <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id, n.progress)}>{n.label}</a>
  ));

  return (
    <>
      <header className="nav">
        <a href="#inicio" className="nav-brand" onClick={(e) => go(e, 'inicio', 0)}>Pousada Namastê</a>
        <nav className="nav-links" aria-label="Principal">{links}</nav>
        <a href="#contato" className="btn" onClick={(e) => go(e, 'contato', -1)}>Consultar disponibilidade <i className="ri-arrow-right-line" /></a>
        <button type="button" className="burger" aria-label="Abrir menu" onClick={() => setOpen((o) => !o)}>
          <i className={open ? 'ri-close-line' : 'ri-menu-line'} />
        </button>
      </header>
      {open && (
        <nav className="mobile-menu" aria-label="Menu móvel">
          {links}
          <a href="#contato" className="btn" onClick={(e) => go(e, 'contato', -1)}>Consultar disponibilidade</a>
        </nav>
      )}
    </>
  );
}