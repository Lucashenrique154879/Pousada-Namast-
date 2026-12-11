import { useState } from 'react';
import type { FormEvent } from 'react';

const SUBMIT = 'https://readdy.ai/api/form/dce29blcv6pmb4412pm0';

export default function ContactPanel() {
  const [sending, setSending] = useState(false);
  const [ok, setOk] = useState('');
  const [formError, setFormError] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const hp = String(fd.get('website_alt') || '').trim();
    fd.delete('website_alt');
    setOk(''); setFormError('');
    if (hp) { setOk('Mensagem enviada! Responderemos em breve.'); return; }
    const msg = String(fd.get('message') || '');
    if (!String(fd.get('name') || '').trim() || !String(fd.get('email') || '').trim()) { setFormError('Preencha nome e e-mail.'); return; }
    if (msg.length > 500) { setFormError('A mensagem deve ter no máximo 500 caracteres.'); return; }
    const body = new URLSearchParams();
    fd.forEach((v, k) => body.append(k, String(v)));
    setSending(true);
    try {
      const response = await fetch(SUBMIT, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      const responseText = await response.text();
      let parsed: { code?: string; message?: string; meta?: { message?: string; detail?: string } } | null = null;
      try { parsed = JSON.parse(responseText); } catch { parsed = null; }
      const serverMsg = parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText;
      if (response.ok && parsed?.code === 'OK' && !/spam/i.test(serverMsg || '')) {
        setOk('Mensagem enviada! Responderemos em breve.');
        form.reset();
      } else {
        setFormError(serverMsg || 'Não foi possível enviar. Tente novamente.');
      }
    } catch {
      setFormError('Falha de conexão. Tente novamente.');
    } finally { setSending(false); }
  };

  return (
    <section className="panel" data-side="full" id="contato">
      <img className="panel-bg" data-parallax="0.32" alt="Lamparina acesa numa parede branca ao anoitecer"
        src="https://readdy.ai/api/search-image?query=Wide%20calm%20dusk%20scene%20of%20a%20white%20courtyard%20wall%20with%20a%20single%20small%20warm%20lantern%20and%20soft%20plant%20silhouettes%2C%20no%20dominant%20subject%2C%20quiet%20even%20composition%2C%20deep%20blue%20night%20sky%2C%20cinematic%20nocturnal%20amber%20glow&width=2400&height=1350&seq=nm-panel-contact&orientation=landscape" />
      <div className="panel-veil" />
      <div className="panel-copy" data-parallax="-0.08" style={{ maxWidth: 'min(720px, 100%)', width: '100%' }}>
        <p className="stamp" data-reveal>06 — Contato e reservas</p>
        <h2 data-reveal>Vamos <em className="accent">conversar</em>?</h2>
        <p className="sub" data-reveal>Entre em contato para consultar disponibilidade e valores. WhatsApp: <span className="todo">[WhatsApp a confirmar]</span></p>
        <form id="contato-pousada" data-readdy-form className="form-card" onSubmit={onSubmit} data-reveal>
          <label>Nome<input name="name" required placeholder="Seu nome" /></label>
          <label>E-mail<input type="email" name="email" required placeholder="voce@email.com" /></label>
          <label>Chegada (opcional)<input name="checkin" placeholder="dd/mm/aaaa" /></label>
          <label>Saída (opcional)<input name="checkout" placeholder="dd/mm/aaaa" /></label>
          <label className="full">Mensagem<textarea name="message" maxLength={500} placeholder="Quantas pessoas, datas, dúvidas..." /></label>
          <input type="text" name="website_alt" className="fld-aux" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly
            onFocus={(e) => e.currentTarget.removeAttribute('readonly')} />
          <div className="full" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
            <button type="submit" className="btn" disabled={sending}>{sending ? 'Enviando...' : 'Enviar pedido de informações'} <i className="ri-arrow-right-line" /></button>
            {ok && <p className="form-status ok">{ok}</p>}
            {formError && <p className="form-status err">{formError}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}