import { MapPin } from 'lucide-react';
import { IMG } from '../data/content';
import { Quote } from '../components/ui';

export function StoreReveal() {
  return (
    <section id="inicio" className="store-reveal" aria-label="Conheça a Tuchê Impressão">
      <div className="store-reveal__stage">
        <img className="store-reveal__facade" src={IMG.fachada} alt="" loading="eager" fetchPriority="low" decoding="async" />
        <img className="store-reveal__entry" src={IMG.entrada} alt="" loading="eager" decoding="async" />
        <img className="store-reveal__interior" src={IMG.galpao2} alt="" loading="eager" fetchPriority="high" decoding="async" />
        <div className="store-reveal__shade" />
        <p className="store-reveal__prompt">Role para sair do galpão <span aria-hidden="true">↓</span></p>
        <div className="store-reveal__copy">
          <h1 aria-label="Sua ideia ganha forma. Sua marca ganha destaque.">
            {['Sua ideia ganha forma.', 'Sua marca ganha destaque.'].map((line, i) => (
              <span className="store-reveal__line-wrap" key={line} aria-hidden="true">
                <span className={`store-reveal__line${i ? ' is-red' : ''}`}>{line}</span>
              </span>
            ))}
          </h1>
          <p className="store-reveal__lead">Impressão e comunicação visual para transformar projetos em experiências que chamam atenção.</p>
          <div className="store-reveal__actions">
            <a className="btn solid" href="#servicos">Conheça nossos serviços</a>
            <Quote variant="line light">Solicite um orçamento</Quote>
          </div>
          <p className="store-reveal__location"><MapPin size={16} aria-hidden="true" /> Itabaiana, Sergipe · Impressão em grandes formatos, fachadas, ACM e plotagens</p>
        </div>
      </div>
    </section>
  );
}
