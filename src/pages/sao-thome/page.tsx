import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ContentNav from '@/components/feature/ContentNav';
import Footer from '@/pages/home/components/Footer';

const timeline = [
  {
    year: 'Século XVIII',
    title: 'A ocupação da serra',
    text: 'A formação do povoado está ligada à ocupação do sul de Minas e ao trabalho com a pedra. As famílias que se instalaram na serra construíram com o material que tinham à mão: o quartzito. Datas e nomes precisam ser conferidos com fontes locais — [a confirmar].',
  },
  {
    year: 'C. 1770',
    title: 'O arraial de São Tomé',
    text: 'A data tradicional de fundação do arraial é 1770, ligada à devoção a São Tomé. É uma referência contada na história oral e em registros municipais — [confirmar com fontes locais].',
  },
  {
    year: 'Século XIX',
    title: 'A cidade de pedra',
    text: 'As casas foram levantadas com blocos irregulares de quartzito, assentados com juntas largas. Paredes grossas, portas de madeira e beirais curtos: uma arquitetura feita para durar e para o frio da serra.',
  },
  {
    year: 'Século XX',
    title: 'Fé, misticismo e visitantes',
    text: 'A fama de lugar místico cresceu junto com a devoção popular. As histórias de aparições e de passagens secretas passaram a atrair gente de fora — e essa mistura de fé e mistério virou parte da identidade da cidade.',
  },
  {
    year: 'Hoje',
    title: 'Serra, silêncio e céu aberto',
    text: 'A cidade recebe quem busca caminhadas, artesanato, cozinha mineira e noites de céu estrelado. Segue pequena, de ruas de terra e pedra — e é assim que se visita: a pé, sem pressa.',
  },
];

export default function SaoThome() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <ContentNav />
      <main>
        <section className="pg-hero">
          <img className="pg-hero-bg" alt="Serra de quartzito com a cidade de São Thomé das Letras ao entardecer"
            src="https://readdy.ai/api/search-image?query=Wide%20cinematic%20landscape%20of%20the%20quartzite%20highlands%20of%20southern%20Minas%20Gerais%20at%20dusk%2C%20a%20small%20stone%20village%20with%20warm%20lights%20in%20the%20valley%2C%20deep%20blue%20sky%2C%20quiet%20amber%20glow%2C%20high%20detail&width=2400&height=1350&seq=nm-st-hero&orientation=landscape" />
          <div className="pg-hero-veil" />
          <div className="pg-hero-content">
            <p className="stamp">São Thomé das Letras</p>
            <h1 className="pg-title">A cidade,<br />a pedra e a <em className="accent">casa</em>.</h1>
            <p className="pg-lead">De onde vem São Thomé das Letras, como a cidade se formou em torno do quartzito — e a história da pousada que abriu suas portas aqui.</p>
          </div>
        </section>

        <section className="pg-section">
          <div className="pg-section-head">
            <div>
              <h2>A história da cidade</h2>
              <p className="sub">Um percurso em cinco tempos. Onde há dúvida de data ou nome, deixamos marcado para conferência.</p>
            </div>
            <Link className="pg-back" to="/">Voltar ao início <i className="ri-arrow-right-line" /></Link>
          </div>
          <div className="timeline">
            {timeline.map((t) => (
              <article className="tl-item" key={t.year}>
                <div className="tl-year">{t.year}</div>
                <div className="tl-body">
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pg-section pg-section--alt">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'clamp(24px,4vw,64px)', alignItems: 'center' }}>
            <figure style={{ margin: 0, borderRadius: 18, overflow: 'hidden', height: 460, border: '1px solid color-mix(in srgb, var(--text) 12%, transparent)' }}>
              <img style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Parede de quartzito com blocos irregulares em detalhe"
                src="https://readdy.ai/api/search-image?query=Close%20detail%20of%20irregular%20quartzite%20stone%20blocks%20in%20an%20old%20village%20wall%2C%20warm%20raking%20afternoon%20light%2C%20fine%20grain%20and%20texture%2C%20minimal%20quiet%20composition%2C%20cinematic%20heritage%20photography&width=1400&height=1700&seq=nm-st-stone&orientation=portrait" />
            </figure>
            <div>
              <p className="stamp">A pedra</p>
              <h2 style={{ fontSize: 'clamp(26px,3.4vw,44px)', lineHeight: 1.05, letterSpacing: '-.03em', margin: '12px 0 16px', fontWeight: 600 }}>
                Tudo aqui veio<br /><em className="accent">do mesmo lugar</em>.
              </h2>
              <div className="prose">
                <p>O quartzito está nas paredes, no chão, nas escadas e nos muros. É o material que a serra oferece e que a cidade aprendeu a usar: blocos irregulares, juntas largas, superfícies que guardam o tempo.</p>
                <p>Caminhar pelo centro é reparar nisso. As fachadas não são revestimento: são a própria estrutura. É por isso que a cidade tem uma unidade visual tão forte, mesmo nas construções mais simples.</p>
                <blockquote>A pedra não é cenário. É casa, chão e memória.</blockquote>
              </div>
            </div>
          </div>
        </section>

        <section className="pg-section">
          <div className="pg-section-head">
            <div>
              <h2>A história da pousada</h2>
              <p className="sub">Esta parte está reservada para a história real da casa — quem a construiu, o que mudou e por quê.</p>
            </div>
          </div>
          <div className="prose">
            <p>A Pousada Namastê nasceu de uma casa simples numa rua tranquila de São Thomé. A estrutura, as portas de madeira e o pátio com árvore são a base de tudo: a hospedagem foi pensada em volta deles, sem descaracterizar o que já existia.</p>
            <p>O jardim, com as pedras em forma de coração no gramado, é o coração da casa. É onde se toma o café da manhã, onde se conversa no fim do dia e onde se percebe que a cidade vai devagar.</p>
            <p className="todo">[Texto completo da história da pousada a confirmar com os anfitriões: ano de abertura, origem da casa, reformas, quem cuidou do jardim e significado do nome.]</p>
          </div>

          <div className="info-grid" style={{ marginTop: 34 }}>
            <article className="info-card">
              <i className="ri-home-heart-line" aria-hidden="true" />
              <h3>A casa</h3>
              <p>Paredes brancas de cal, esquadrias de madeira escura e plantas em todos os cantos. <span className="todo">[ano e origem a confirmar]</span></p>
            </article>
            <article className="info-card">
              <i className="ri-plant-line" aria-hidden="true" />
              <h3>O jardim</h3>
              <p>Feito aos poucos, com espécies que se adaptaram ao clima da serra. <span className="todo">[quem cuidou, a confirmar]</span></p>
            </article>
            <article className="info-card">
              <i className="ri-sparkling-line" aria-hidden="true" />
              <h3>O nome</h3>
              <p>Namastê, saudação de encontro e respeito. <span className="todo">[motivo da escolha, a confirmar]</span></p>
            </article>
            <article className="info-card">
              <i className="ri-group-line" aria-hidden="true" />
              <h3>Quem recebe</h3>
              <p>Uma hospedagem pequena, com atendimento direto de quem mora aqui. <span className="todo">[equipe a confirmar]</span></p>
            </article>
          </div>
        </section>

        <section className="pg-section pg-section--alt">
          <div className="pg-section-head">
            <div>
              <h2>Antes de vir</h2>
              <p className="sub">O essencial para chegar bem e aproveitar a cidade com calma.</p>
            </div>
          </div>
          <div className="info-grid">
            <article className="info-card">
              <i className="ri-road-map-line" aria-hidden="true" />
              <h3>Como chegar</h3>
              <p>Acesso por estradas de serra, com curvas e trechos de subida. Recomendamos chegar com luz do dia. <span className="todo">[rotas a confirmar]</span></p>
            </article>
            <article className="info-card">
              <i className="ri-walk-line" aria-hidden="true" />
              <h3>Ande a pé</h3>
              <p>O centro se conhece caminhando. Ruas de terra e pedra pedem calçado fechado e sem salto.</p>
            </article>
            <article className="info-card">
              <i className="ri-temp-cold-line" aria-hidden="true" />
              <h3>Camadas de roupa</h3>
              <p>Sol forte ao meio-dia e frio depois do pôr do sol. Leve um casaco mesmo em dias quentes.</p>
            </article>
            <article className="info-card">
              <i className="ri-moon-clear-line" aria-hidden="true" />
              <h3>O céu da noite</h3>
              <p>Longe da luz da cidade grande, o céu daqui rende. Vale sair ao pátio depois do jantar.</p>
            </article>
          </div>
          <div className="map-frame" style={{ marginTop: 28 }}>
            <iframe
              title="Mapa de São Thomé das Letras, Minas Gerais"
              src="https://www.google.com/maps?q=S%C3%A3o%20Thom%C3%A9%20das%20Letras%2C%20MG%2C%20Brasil&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p style={{ marginTop: 12, fontSize: 12, color: 'var(--muted)' }}>
            Localização aproximada da cidade. Endereço exato da pousada: <span className="todo">[a confirmar]</span>
          </p>
        </section>

        <section className="pg-section">
          <div className="pg-section-head">
            <div>
              <h2>Continue lendo</h2>
              <p className="sub">Histórias, dicas e sabores da cidade no nosso blog.</p>
            </div>
            <Link className="btn" to="/blog">Ir para o blog <i className="ri-arrow-right-line" /></Link>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link className="pill" to="/blog/a-cidade-que-nasceu-da-pedra">A cidade que nasceu da pedra <i className="ri-arrow-right-up-line" /></Link>
            <Link className="pill" to="/blog/lendas-e-misticismo-na-serra">Lendas e misticismo <i className="ri-arrow-right-up-line" /></Link>
            <Link className="pill" to="/blog/o-que-levar-na-mala">O que levar na mala <i className="ri-arrow-right-up-line" /></Link>
            <Link className="pill" to="/galeria">Ver a galeria <i className="ri-image-line" /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}