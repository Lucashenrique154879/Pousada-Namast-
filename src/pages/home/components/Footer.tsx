import { Link, useLocation } from 'react-router-dom';
import { INSTAGRAM_URL } from '@/mocks/content';

export default function Footer() {
  const { pathname } = useLocation();
  const contactState = { scrollTo: 'contato' };
  const contactLink = pathname === '/'
    ? <a className="pill" href="#contato">Fale com a pousada <i className="ri-arrow-right-line" /></a>
    : <Link className="pill" to="/" state={contactState}>Fale com a pousada <i className="ri-arrow-right-line" /></Link>;

  return (
    <footer className="footer">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 40 }}>
        <div style={{ maxWidth: 420 }}>
          <p className="stamp">Pousada Namastê</p>
          <h2 style={{ fontSize: 'clamp(28px,3.6vw,44px)', fontWeight: 600, letterSpacing: '-.03em', margin: '12px 0 0', lineHeight: 1.05 }}>
            Até breve em <em className="accent">São Thomé</em>.
          </h2>
        </div>

        <nav aria-label="Páginas" style={{ display: 'grid', gap: 10, fontSize: 14, color: 'var(--muted)' }}>
          <p className="stamp">Navegue</p>
          <Link to="/galeria" style={{ textDecoration: 'none' }}>Galeria de fotos e vídeos</Link>
          <Link to="/sao-thome" style={{ textDecoration: 'none' }}>A cidade e a pousada</Link>
          <Link to="/blog" style={{ textDecoration: 'none' }}>Blog da serra</Link>
        </nav>

        <div style={{ display: 'grid', gap: 10, fontSize: 14, color: 'var(--muted)' }}>
          <p className="stamp">Localização</p>
          <span>São Thomé das Letras · MG · Brasil</span>
          <span className="todo" style={{ width: 'fit-content' }}>[endereço a confirmar]</span>
        </div>

        <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
          <p className="stamp">Contato</p>
          <a className="pill" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><i className="ri-instagram-line" /> @pousadanamaste.saothome</a>
          {contactLink}
          <span className="todo" style={{ width: 'fit-content' }}>[WhatsApp a confirmar]</span>
        </div>
      </div>
      <div style={{ marginTop: 56, paddingTop: 20, borderTop: '1px solid color-mix(in srgb, var(--text) 10%, transparent)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, fontSize: 12, color: 'var(--muted)' }}>
        <div style={{ display: 'grid', gap: 6 }}>
          <span>© 2026 Pousada Namastê. Todos os direitos reservados.</span>
          <span>Este site está sendo desenvolvido por Lucas Henrique, entre em contato.</span>
        </div>
        <a className="pill" href="https://wa.me/5533998542100" target="_blank" rel="noopener noreferrer">
          <i className="ri-whatsapp-line" aria-hidden="true" /> Entre em contato pelo WhatsApp
        </a>
      </div>
    </footer>
  );
}