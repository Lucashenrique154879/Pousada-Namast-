import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Início' },
  { to: '/galeria', label: 'Galeria' },
  { to: '/sao-thome', label: 'São Thomé' },
  { to: '/blog', label: 'Blog' },
];

export default function ContentNav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const items = links.map((l) => (
    <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
      style={pathname === l.to ? { color: 'var(--accent2)' } : undefined}>{l.label}</Link>
  ));
  return (
    <>
      <header className="nav pg-nav">
        <Link to="/" className="nav-brand">Pousada Namastê</Link>
        <nav className="nav-links" aria-label="Principal">{items}</nav>
        <Link to="/" state={{ scrollTo: 'contato' }} className="btn">Consultar disponibilidade <i className="ri-arrow-right-line" /></Link>
        <button type="button" className="burger" aria-label="Abrir menu" onClick={() => setOpen((o) => !o)}>
          <i className={open ? 'ri-close-line' : 'ri-menu-line'} />
        </button>
      </header>
      {open && (
        <nav className="mobile-menu" aria-label="Menu móvel">
          {items}
          <Link to="/" state={{ scrollTo: 'contato' }} className="btn" onClick={() => setOpen(false)}>Consultar disponibilidade</Link>
        </nav>
      )}
    </>
  );
}