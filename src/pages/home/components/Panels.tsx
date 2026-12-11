import { Link } from 'react-router-dom';
import { galleryItems } from '@/mocks/content';

export function Manifesto() {
  return (
    <section className="panel manifesto" id="manifesto">
      <span className="panel-accent" aria-hidden="true" data-parallax="0.55" style={{ right: '8vw', top: '18%' }}>02</span>
      <p className="manifesto-text" data-words>
        Uma casa <em className="accent">acolhedora</em> em São Thomé das Letras, com portas de madeira, um jardim cuidado
        e espaço para <em className="accent">desacelerar</em> sem pressa.
      </p>
    </section>
  );
}

export function Story() {
  return (
    <section className="panel" data-side="left" id="a-pousada">
      <img className="panel-bg" data-parallax="0.32" alt="Fachada branca da pousada com janelas de madeira e árvores ao entardecer"
        src="https://readdy.ai/api/search-image?query=Wide%20view%20of%20a%20small%20white%20lime%20washed%20Brazilian%20country%20guesthouse%20with%20dark%20wood%20windows%20glowing%20warm%2C%20main%20subject%20in%20the%20right%20third%20of%20the%20frame%2C%20the%20left%20half%20calm%20and%20empty%20with%20deep%20blue%20dusk%20sky%20and%20dark%20foliage%20shadow%2C%20cinematic%20nocturnal%20warm%20amber%20light&width=2400&height=1350&seq=nm-panel-story&orientation=landscape" />
      <div className="panel-veil" />
      <div className="panel-copy" data-parallax="-0.08">
        <p className="stamp" data-reveal>03 — A pousada</p>
        <h2 data-reveal>Pequena, <em className="accent">independente</em>,<br />feita de detalhes.</h2>
        <p className="sub" data-reveal>Paredes brancas, madeira escura, plantas e um pátio para estar. Uma hospedagem simples, do jeito que aparece em nossas fotos.</p>
        <div className="pull" data-reveal>
          <p>Comodidades: <span className="todo">[comodidades a confirmar]</span> · Horários: <span className="todo">[check-in/out a confirmar]</span></p>
        </div>
        <a className="btn" href="#contato" data-reveal style={{ width: 'fit-content' }}>Pedir informações <i className="ri-arrow-right-line" /></a>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="panel" data-side="full" id="galeria">
      <img className="panel-bg" data-parallax="0.32" alt="Textura de folhagem escura iluminada por luz quente"
        src="https://readdy.ai/api/search-image?query=Wide%20quiet%20texture%20of%20dark%20tropical%20foliage%20and%20tree%20canopy%20at%20dusk%20with%20soft%20warm%20amber%20glints%2C%20no%20single%20subject%2C%20even%20calm%20composition%20across%20the%20frame%2C%20deep%20blue%20black%20shadows%2C%20cinematic%20nocturnal%20mood&width=2400&height=1350&seq=nm-panel-gallery&orientation=landscape" />
      <div className="panel-veil" />
      <span className="panel-accent" aria-hidden="true" data-parallax="0.55" style={{ left: '6vw', top: '8%' }}>04</span>
      <div className="panel-copy panel-copy--wide" data-parallax="-0.08">
        <p className="stamp" data-reveal>04 — Galeria</p>
        <h2 data-reveal>Os espaços, como <em className="accent">são</em>.</h2>
        <p className="sub" data-reveal>Imagens provisórias <span className="todo">[substituir pelas fotos reais da pousada]</span></p>
        <div className="gallery">
          {galleryItems.map((g) => (
            <figure className="card" key={g.caption} data-reveal style={{ margin: 0 }}>
              <div className="ph"><img src={g.src} alt={g.alt} title={`${g.caption} - Pousada Namastê`} /></div>
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 4 }} data-reveal>
          <Link className="btn" to="/galeria">Abrir a galeria completa <i className="ri-arrow-right-line" /></Link>
          <Link className="btn btn-ghost" to="/blog">Ler o blog <i className="ri-book-open-line" /></Link>
        </div>
      </div>
    </section>
  );
}

export function SaoThome() {
  return (
    <section className="panel" data-side="right" id="sao-thome">
      <img className="panel-bg" data-parallax="0.32" alt="Paisagem de serra rochosa de Minas Gerais ao entardecer"
        src="https://readdy.ai/api/search-image?query=Rocky%20quartzite%20highland%20landscape%20of%20southern%20Minas%20Gerais%20at%20blue%20hour%20with%20a%20small%20stone%20village%20glowing%20warm%2C%20main%20subject%20in%20the%20left%20third%20of%20the%20frame%2C%20the%20right%20half%20calm%20and%20empty%20dark%20sky%20and%20shadowed%20hills%2C%20cinematic%20nocturnal%20amber%20tones&width=2400&height=1350&seq=nm-panel-sthome&orientation=landscape" />
      <div className="panel-veil" />
      <div className="panel-copy panel-copy--list" data-parallax="-0.08" style={{ maxWidth: 'min(760px, 100%)' }}>
        <p className="stamp" data-reveal>05 — São Thomé das Letras</p>
        <h2 data-reveal>Uma cidade de <em className="accent">pedra</em><br />na serra mineira.</h2>
        <ul className="rule-list">
          <li data-reveal><span className="idx">01</span><h3>Onde fica</h3><p>Sul de Minas Gerais, Brasil. Como chegar: <span className="todo">[a confirmar]</span></p></li>
          <li data-reveal><span className="idx">02</span><h3>A cidade</h3><p>Conhecida por suas construções em pedra e pelas paisagens da serra.</p></li>
          <li data-reveal><span className="idx">03</span><h3>Passeios</h3><p>Sugestões de roteiro <span className="todo">[a confirmar com a pousada]</span></p></li>
          <li data-reveal><span className="idx">04</span><h3>Dicas</h3><p>Pergunte-nos ao reservar — respondemos com informações atualizadas.</p></li>
        </ul>
        <Link className="btn" to="/sao-thome" data-reveal style={{ width: 'fit-content' }}>
          A história da cidade e da casa <i className="ri-arrow-right-line" />
        </Link>
      </div>
    </section>
  );
}