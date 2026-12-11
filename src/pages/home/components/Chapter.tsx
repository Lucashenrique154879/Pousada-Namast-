import { VIDEO_URL, COVER_URL } from '@/mocks/content';
import { scrollToChapterProgress } from '@/hooks/useChapterEngine';

function Lines({ html }: { html: string }) {
  return (
    <>
      {html.split(/<br\s*\/?>/i).map((l) => (
        <span className="line" key={l}><span className="line-in" dangerouslySetInnerHTML={{ __html: l }} /></span>
      ))}
    </>
  );
}

export default function Chapter() {
  return (
    <section className="chapter" data-video={VIDEO_URL} data-label="Pousada Namastê" style={{ ['--beat-count' as string]: 5 }}>
      <div className="stage">
        <img className="plate" src={COVER_URL} width={1920} height={1080} fetchPriority="high" decoding="async"
          alt="Pátio da Pousada Namastê ao entardecer: paredes brancas, janelas de madeira iluminadas, uma grande árvore, mesa com toalha clara e pedras em forma de coração no gramado" />
        <div className="veil" aria-hidden="true" />
        <div className="veil veil-light" aria-hidden="true" />

        <div className="beat" data-from="0" data-to=".2143" data-pos="left" data-depth="soft" data-tone="light" data-motion="track" id="inicio">
          <p className="stamp">01 · São Thomé das Letras, MG</p>
          <h1><Lines html={'Pousada<br><em class="accent">Namastê</em>'} /></h1>
          <p className="sub">Uma pousada independente, com pátio, jardim e luz de fim de tarde.</p>
          <a className="btn cta" href="#contato" onClick={(e) => { e.preventDefault(); document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Consultar disponibilidade <i className="ri-arrow-right-line" />
          </a>
          <div className="scroll-cue" aria-hidden="true"><span>Role para explorar</span><i className="ri-arrow-down-line" /></div>
        </div>

        <div className="beat" data-from=".2143" data-to=".4286" data-pos="right" data-depth="soft" data-tone="dark" data-motion="rise" id="promessa">
          <p className="stamp">02 · Chegar</p>
          <h2><Lines html={'Sombra de árvore,<br>tempo <em class="accent">devagar</em>.'} /></h2>
        </div>

        <div className="beat" data-from=".4286" data-to=".6429" data-pos="left" data-depth="soft" data-tone="light" data-motion="drift" id="jardim">
          <p className="stamp">03 · O pátio</p>
          <h2><Lines html={'Um jardim no<br>meio da <em class="accent">casa</em>.'} /></h2>
          <ul className="points">
            <li>Gramado com pedras em coração</li>
            <li>Mesa ao ar livre sob a árvore</li>
            <li>Plantas e vasos por toda parte</li>
          </ul>
        </div>

        <div className="beat" data-from=".6429" data-to=".7857" data-pos="left" data-depth="soft" data-tone="light" data-motion="zoom" id="detalhes">
          <p className="stamp">04 · Detalhes</p>
          <h2><Lines html={'Madeira escura,<br>parede <em class="accent">caiada</em>.'} /></h2>
          <p className="sub">Janelas de madeira e paredes brancas, simples e cuidadas.</p>
        </div>

        <div className="beat" data-from=".7857" data-to="1" data-pos="left" data-depth="soft" data-tone="dark" data-motion="rise" id="onde">
          <p className="stamp">05 · Onde estamos</p>
          <h2><Lines html={'Quando a luz<br><em class="accent">acende</em>, é aqui.'} /></h2>
          <p className="sub">São Thomé das Letras, Minas Gerais. Endereço: <span className="todo">[endereço a confirmar]</span></p>
          <a className="btn cta" href="#sao-thome" onClick={(e) => { e.preventDefault(); scrollToChapterProgress(1); setTimeout(() => document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' }), 50); }}>
            Continuar <i className="ri-arrow-down-line" />
          </a>
        </div>
      </div>
    </section>
  );
}