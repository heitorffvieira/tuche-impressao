import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { COMPANY, hasWhatsApp, quoteMessage, telephoneLink, whatsappLink } from '../config/company';
import { PORTFOLIO, SERVICES } from '../data/content';
import { InkMarks, Label } from '../components/ui';

export function QuoteForm({ selection }) {
  const [service, setService] = useState('');
  const [destination, setDestination] = useState('');
  const [ready, setReady] = useState(false);
  const project = PORTFOLIO.find(({ id }) => id === selection.project);

  useEffect(() => {
    if (selection.service) setService(selection.service);
    setDestination('');
  }, [selection]);

  useEffect(() => setReady(true), []);

  function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const name = fields.name.trim();
    const nameInput = event.currentTarget.elements.namedItem('name');
    if (!name) {
      nameInput.setCustomValidity('Informe seu nome.');
      nameInput.reportValidity();
      return;
    }

    const message = quoteMessage({
      name,
      service: SERVICES.find(({ id }) => id === service)?.name || 'Preciso de orientação',
      project: project?.title,
      dimensions: fields.dimensions.trim(),
      quantity: fields.quantity,
      description: fields.description.trim(),
    });
    const link = hasWhatsApp ? whatsappLink(message)
      : `mailto:${COMPANY.email}?subject=${encodeURIComponent('Orçamento pelo site da Tuchê Impressão')}&body=${encodeURIComponent(message)}`;
    setDestination(link);
    if (hasWhatsApp) window.open(link, '_blank', 'noopener,noreferrer');
    else window.location.href = link;
  }

  const Channel = hasWhatsApp ? MessageCircle : Mail;

  return (
    <section id="orcamento" className="section quote-section" tabIndex={-1}>
      <div className="container quote-section__grid">
        <div className="quote-section__copy reveal-section" data-scroll-reveal>
          <Label>Orçamento</Label>
          <h2>Vamos dar forma<br />à sua ideia?</h2>
          <p>Conte o que você precisa. Com as informações do seu projeto, a equipe pode orientar a escolha do material e preparar o orçamento.</p>
          <a href={telephoneLink}><Phone size={19} aria-hidden="true" />{COMPANY.phone}</a>
          <InkMarks />
        </div>

        <form className="quote-form" method="post" onSubmit={submit} onChange={() => setDestination('')} aria-label="Formulário de orçamento">
          {project && <p className="quote-form__reference">Projeto de referência <strong>{project.name}</strong></p>}
          <div className="form-row">
            <label>Seu nome <input name="name" autoComplete="name" required maxLength={90} onChange={(event) => event.currentTarget.setCustomValidity('')} /></label>
            <div className="form-field"><label htmlFor="quote-service">Serviço</label>
              <select id="quote-service" name="service" required value={service} onChange={(event) => setService(event.target.value)}>
                <option value="" disabled>Selecione um serviço</option>
                {SERVICES.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                <option value="orientacao">Preciso de orientação</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <label>Dimensões <span>(opcional)</span><input name="dimensions" placeholder="Ex. 3 m × 1 m" maxLength={90} /></label>
            <label>Quantidade <span>(opcional)</span><input name="quantity" type="number" min="1" max="999999" step="1" inputMode="numeric" /></label>
          </div>
          <label>Sobre o projeto <span>(opcional)</span><textarea name="description" rows={3} maxLength={700} placeholder="Onde a peça será usada? Já tem arte ou alguma referência?" /></label>
          <button type="submit" disabled={!ready} className="button button--accent"><Channel size={19} aria-hidden="true" />
            {hasWhatsApp ? 'Continuar no WhatsApp' : 'Continuar por e-mail'}<ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <p className="quote-form__note">Revise a mensagem e anexe suas referências {hasWhatsApp ? 'na conversa do WhatsApp' : 'no e-mail'}, se tiver.</p>
          <noscript><p className="quote-form__note">Peça seu orçamento pelo <a href={whatsappLink()}>{hasWhatsApp ? 'WhatsApp' : 'telefone'}</a>.</p></noscript>
          {destination && (
            <p className="quote-form__status" role="status">
              Envie a mensagem pelo {hasWhatsApp ? 'WhatsApp' : 'seu e-mail'} para concluir o pedido.{' '}
              <a href={destination} target={hasWhatsApp ? '_blank' : undefined} rel={hasWhatsApp ? 'noopener noreferrer' : undefined}>Abrir mensagem</a>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
