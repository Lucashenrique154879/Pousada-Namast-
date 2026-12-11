import { useState } from 'react';
import { galleryPhotos, galleryCategories } from '@/mocks/gallery';

interface Props { onOpen: (id: string) => void }

export default function GalleryGrid({ onOpen }: Props) {
  const [active, setActive] = useState<'todos' | string>('todos');
  const photos = active === 'todos' ? galleryPhotos : galleryPhotos.filter((p) => p.category === active);

  return (
    <div>
      <div className="filters" role="tablist" aria-label="Filtrar fotos">
        {galleryCategories.map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={active === c.key}
            className={`chip-btn${active === c.key ? ' is-active' : ''}`}
            onClick={() => setActive(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="g-grid">
        {photos.map((p) => (
          <figure className="g-item" key={p.id} onClick={() => onOpen(p.id)} role="button" tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpen(p.id); }}>
            <img src={p.src} alt={p.alt} title={`${p.caption} — Pousada Namastê`} />
            <figcaption className="g-cap">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p style={{ marginTop: 20, fontSize: 12, color: 'var(--muted)' }}>
        Imagens provisórias <span className="todo">[substituir pelas fotos reais da pousada]</span>
      </p>
    </div>
  );
}