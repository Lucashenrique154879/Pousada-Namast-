import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ContentNav from '@/components/feature/ContentNav';
import Footer from '@/pages/home/components/Footer';
import GalleryGrid from './components/GalleryGrid';
import Lightbox from './components/Lightbox';
import { galleryPhotos, galleryVideos } from '@/mocks/gallery';

export default function Galeria() {
  const [photoId, setPhotoId] = useState<string | null>(null);
  const [videoId, setVideoId] = useState<string | null>(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const index = useMemo(() => galleryPhotos.findIndex((p) => p.id === photoId), [photoId]);
  const video = galleryVideos.find((v) => v.id === videoId);

  useEffect(() => {
    if (!video) return undefined;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setVideoId(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [video]);

  const move = (dir: number) => {
    if (index < 0) return;
    const next = (index + dir + galleryPhotos.length) % galleryPhotos.length;
    setPhotoId(galleryPhotos[next].id);
  };

  return (
    <>
      <ContentNav />
      <main>
        <section className="pg-hero">
          <img className="pg-hero-bg" alt="Pátio da pousada ao entardecer"
            src="https://readdy.ai/api/search-image?query=Wide%20cinematic%20view%20of%20a%20white%20Brazilian%20country%20guesthouse%20courtyard%20at%20dusk%2C%20dark%20wood%20windows%20glowing%20warm%20amber%2C%20plants%20and%20stone%20table%2C%20deep%20blue%20evening%20sky%2C%20calm%20warm%20and%20inviting%20mood&width=2400&height=1350&seq=nm-gal-hero&orientation=landscape" />
          <div className="pg-hero-veil" />
          <div className="pg-hero-content">
            <p className="stamp">Galeria</p>
            <h1 className="pg-title">Os espaços,<br /><em className="accent">como são</em>.</h1>
            <p className="pg-lead">Fotos do pátio, dos quartos e dos detalhes que fazem esta casa — além de vídeos curtos do lugar ao anoitecer.</p>
            <div className="post-meta" style={{ marginTop: 6 }}>
              <span>{galleryPhotos.length} fotos</span>
              <span>·</span>
              <span>{galleryVideos.length} vídeos</span>
              <span>·</span>
              <span>São Thomé das Letras · MG</span>
            </div>
          </div>
        </section>

        <section className="pg-section">
          <div className="pg-section-head">
            <div>
              <h2>Fotos</h2>
              <p className="sub">Toque em uma imagem para ver em tela cheia. Use as setas do teclado para navegar.</p>
            </div>
            <Link className="pg-back" to="/">Voltar ao início <i className="ri-arrow-right-line" /></Link>
          </div>
          <GalleryGrid onOpen={setPhotoId} />
        </section>

        <section className="pg-section pg-section--alt">
          <div className="pg-section-head">
            <div>
              <h2>Vídeos do lugar</h2>
              <p className="sub">Imagens em movimento do pátio, do jardim e das janelas acesas no fim do dia.</p>
            </div>
          </div>
          <div className="video-grid">
            {galleryVideos.map((v) => (
              <figure className="video-card" key={v.id} style={{ margin: 0 }} onClick={() => setVideoId(v.id)}
                role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') setVideoId(v.id); }}>
                <div className="ph"><img src={v.thumb} alt={v.alt} title={`${v.title} — Pousada Namastê`} /></div>
                <div className="play" aria-hidden="true">
                  <i className={v.available ? 'ri-play-circle-line' : 'ri-time-line'} />
                </div>
                <figcaption className="meta">
                  <strong style={{ fontWeight: 500 }}>{v.title}</strong>
                  <span>{v.available ? v.duration : 'EM BREVE'}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: 18, fontSize: 12, color: 'var(--muted)' }}>
            Vídeo 1 disponível. Vídeos 2 e 3: <span className="todo">[enviar os arquivos reais da pousada]</span>
          </p>
        </section>

        <section className="pg-section">
          <div className="info-grid">
            <article className="info-card">
              <i className="ri-camera-line" aria-hidden="true" />
              <h3>Fotos reais, sem filtro</h3>
              <p>As imagens desta página são provisórias e serão substituídas pelas fotos oficiais da pousada, sem tratamento artificial.</p>
            </article>
            <article className="info-card">
              <i className="ri-instagram-line" aria-hidden="true" />
              <h3>Também no Instagram</h3>
              <p>Publicamos o dia a dia da casa no perfil <a href="https://www.instagram.com/pousadanamaste.saothome/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent2)' }}>@pousadanamaste.saothome</a>.</p>
            </article>
            <article className="info-card">
              <i className="ri-image-line" aria-hidden="true" />
              <h3>Quer ver um espaço específico?</h3>
              <p>Peça nas informações de reserva: enviamos fotos de quartos e áreas comuns antes da sua chegada.</p>
            </article>
          </div>
          <div style={{ marginTop: 32 }}>
            <Link className="btn" to="/" state={{ scrollTo: 'contato' }}>Falar com a pousada <i className="ri-arrow-right-line" /></Link>
          </div>
        </section>
      </main>
      <Footer />

      {photoId && index >= 0 && (
        <Lightbox photos={galleryPhotos} index={index} onClose={() => setPhotoId(null)} onMove={move} />
      )}

      {video && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={video.title} onClick={() => setVideoId(null)}>
          <div className="lb-body" onClick={(e) => e.stopPropagation()}>
            {video.available ? (
              <video src={video.src} poster={video.thumb} controls autoPlay playsInline />
            ) : (
              <>
                <img src={video.thumb} alt={video.alt} />
                <p className="lb-cap">Este vídeo ainda será adicionado. <span className="todo">[arquivo a enviar]</span></p>
              </>
            )}
            <p className="lb-cap">{video.title}</p>
          </div>
          <button type="button" className="lb-btn lb-close" aria-label="Fechar" onClick={() => setVideoId(null)}>
            <i className="ri-close-line" />
          </button>
        </div>
      )}
    </>
  );
}