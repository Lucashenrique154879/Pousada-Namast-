import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ContentNav from '@/components/feature/ContentNav';
import Footer from '@/pages/home/components/Footer';
import { blogPosts, blogCategories } from '@/mocks/blog';

const fmt = (iso: string) => new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${iso}T12:00:00`));

export default function Blog() {
  const [cat, setCat] = useState('Todos');
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const featured = blogPosts[0];
  const list = blogPosts.filter((p) => p.slug !== featured.slug && (cat === 'Todos' || p.category === cat));

  return (
    <>
      <ContentNav />
      <main>
        <section className="pg-hero">
          <img className="pg-hero-bg" alt="Rua de pedra em São Thomé das Letras à luz do fim da tarde"
            src="https://readdy.ai/api/search-image?query=Wide%20cinematic%20view%20of%20a%20quiet%20stone%20street%20in%20a%20Brazilian%20highland%20village%20at%20golden%20hour%2C%20quartzite%20walls%20and%20warm%20window%20lights%2C%20deep%20blue%20sky%20above%2C%20calm%20editorial%20travel%20mood&width=2400&height=1350&seq=nm-blog-hero&orientation=landscape" />
          <div className="pg-hero-veil" />
          <div className="pg-hero-content">
            <p className="stamp">Blog</p>
            <h1 className="pg-title">Histórias<br />da <em className="accent">serra</em>.</h1>
            <p className="pg-lead">Guia de primeira visita, história da cidade, lendas, sabores mineiros e dicas práticas — escritos por quem mora aqui.</p>
          </div>
        </section>

        <section className="pg-section">
          <div className="pg-section-head">
            <div>
              <h2>Em destaque</h2>
              <p className="sub">Um bom ponto de partida para quem está chegando.</p>
            </div>
            <Link className="pg-back" to="/">Voltar ao início <i className="ri-arrow-right-line" /></Link>
          </div>
          <Link className="featured" to={`/blog/${featured.slug}`}>
            <div className="ph">
              <img src={featured.image} alt={featured.alt} title={`${featured.title} — Pousada Namastê`} />
            </div>
            <div className="body">
              <div className="post-meta">
                <span className="cat">{featured.category}</span>
                <span>·</span>
                <span>{fmt(featured.date)}</span>
                <span>·</span>
                <span>{featured.readTime}</span>
              </div>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <span className="more" style={{ color: 'var(--accent)', fontSize: 14 }}>Ler o artigo <i className="ri-arrow-right-line" /></span>
            </div>
          </Link>
        </section>

        <section className="pg-section pg-section--alt">
          <div className="pg-section-head">
            <div>
              <h2>Todos os artigos</h2>
              <p className="sub">{blogPosts.length} publicações sobre São Thomé das Letras e a vida na pousada.</p>
            </div>
          </div>

          <div className="filters" role="tablist" aria-label="Filtrar por assunto">
            {blogCategories.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={cat === c}
                className={`chip-btn${cat === c ? ' is-active' : ''}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>

          <div className="blog-grid">
            {list.map((p) => (
              <Link className="post-card" to={`/blog/${p.slug}`} key={p.slug}>
                <div className="ph"><img src={p.image} alt={p.alt} title={`${p.title} — Pousada Namastê`} /></div>
                <div className="body">
                  <div className="post-meta">
                    <span className="cat">{p.category}</span>
                    <span>·</span>
                    <span>{fmt(p.date)}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="more">Ler mais <i className="ri-arrow-right-line" /></span>
                </div>
              </Link>
            ))}
          </div>
          {list.length === 0 && (
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>Nenhum artigo neste assunto ainda. Escolha outro filtro.</p>
          )}
        </section>

        <section className="pg-section">
          <div className="info-grid">
            <article className="info-card">
              <i className="ri-calendar-event-line" aria-hidden="true" />
              <h3>Quando vir</h3>
              <p>Dias de semana são mais tranquilos. Datas de feriado pedem reserva com antecedência. <span className="todo">[disponibilidade a confirmar]</span></p>
            </article>
            <article className="info-card">
              <i className="ri-quill-pen-line" aria-hidden="true" />
              <h3>Escrito na casa</h3>
              <p>Os textos são da pousada. Sugestões de pauta e correções são bem-vindas na página de contato.</p>
            </article>
            <article className="info-card">
              <i className="ri-image-line" aria-hidden="true" />
              <h3>Veja também</h3>
              <p>Temos uma galeria com fotos e vídeos do pátio, dos quartos e da cidade.</p>
            </article>
          </div>
          <div style={{ marginTop: 30, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link className="btn" to="/galeria">Ver a galeria <i className="ri-image-line" /></Link>
            <Link className="btn btn-ghost" to="/sao-thome">História de São Thomé <i className="ri-arrow-right-line" /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}