import { useEffect } from 'react';
import type { GalleryPhoto } from '@/mocks/gallery';

interface Props {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onMove: (dir: number) => void;
}

export default function Lightbox({ photos, index, onClose, onMove }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose, onMove]);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={photo.caption} onClick={onClose}>
      <div className="lb-body" onClick={(e) => e.stopPropagation()}>
        <img src={photo.src} alt={photo.alt} />
        <p className="lb-cap">{photo.caption} · {index + 1} / {photos.length}</p>
      </div>
      <button type="button" className="lb-btn lb-prev" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); onMove(-1); }}>
        <i className="ri-arrow-left-s-line" />
      </button>
      <button type="button" className="lb-btn lb-next" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); onMove(1); }}>
        <i className="ri-arrow-right-s-line" />
      </button>
      <button type="button" className="lb-btn lb-close" aria-label="Fechar" onClick={onClose}>
        <i className="ri-close-line" />
      </button>
    </div>
  );
}