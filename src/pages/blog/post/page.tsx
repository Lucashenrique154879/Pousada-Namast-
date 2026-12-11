import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import ContentNav from '@/components/feature/ContentNav';
import Footer from '@/pages/home/components/Footer';
import { blogPosts, getPost } from '@/mocks/blog';

const fmt = (iso: string) => new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(`${iso}T12:00:00`));

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!post) {
    return (
      <>
        <ContentNav />
        <main className="pg-section" style={{ paddingTop: 160, minHeight: '70svh' }}>
          <p className="stamp">Blog</p>
          <h1 className="pg-title" style={{ margin: '12px 0 18px' }}>Artigo não encontrado</h1>
          <p className="pg-lead">Esse texto pode ter sido movido. Veja todos os artigos na página do blog.</p>
          <div style={{ marginTop: 26 }}>
            <Link className="btn" to="/blog">Voltar ao blog <i className="ri-arrow-right-line" /></Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 4);

  return (
    <>
      <ContentNav />
      <main>
        <article>
          <header className="pg-section" style={{ paddingTop: 140, paddingBottom: 30 }}>
            <Link className="pg-back" to="/blog"><i className="ri-arrow-left-line" /> Todos os artigos</Link>
            <div className="post-meta" style={{ margin: '22px 0 14px' }}>
              <span className="cat">{post.category}</span>
              <span>·</span>
              <span>{fmt(post.date)}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="pg-title" style={{ maxWidth: '20ch' }}>{post.title}</h1>
            <p className="pg-lead" style={{ marginTop: 16 }}>{post.excerpt}</p>
          </header>

          <div className="pg-section" style={{ paddingTop: 0 }}>
            <div style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid color-mix(in srgb, var(--text) 12%, transparent)', height: 'clamp(240px, 46vw, 520px)' }}>
              <img style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={post.image} alt={post.alt} title={`${post.title} — Pousada Namastê`} />
            </div>
          </div>

          <div className="pg-section pg-section--alt" style={{ paddingTop: 48 }}>
            <div className="post-layout">
              <div className="prose">
                {post.blocks.map((b, i) => {
                  const key = `${post.slug}-${i}`;
                  if (b.type === 'h2') return <h2 key={key}>{b.text}</h2>;
                  if (b.type === 'quote') return <blockquote key={key}>{b.text}</blockquote>;
                  if (b.type === 'img') {
                    return (
                      <figure key={key}>
                        <img src={b.src} alt={b.alt} title={`${post.title} — Pousada Namastê`} />
                        {b.caption && <figcaption>{b.caption}</figcaption>}
                      </figure>
                    );
                  }
                  return <p key={key}>{b.text}</p>;
                })}
                <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <Link className="btn" to="/" state={{ scrollTo: 'contato' }}>Consultar disponibilidade <i className="ri-arrow-right-line" /></Link>
                  <Link className="btn btn-ghost" to="/blog">Outros artigos <i className="ri-book-open-line" /></Link>
                </div>
              </div>

              <aside className="side-card">
                <p className="stamp" style={{ margin: 0 }}>Continue lendo</p>
                {others.map((o) => (
                  <Link key={o.slug} to={`/blog/${o.slug}`}>
                    <span>{o.category}</span>
                    {o.title}
                  </Link>
                ))}
                <Link to="/galeria"><span>Galeria</span>Fotos e vídeos da pousada</Link>
              </aside>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}