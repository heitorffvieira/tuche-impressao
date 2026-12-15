import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IMG } from '../data/content';

const views = [
  { src: IMG.galpao2, title: 'Galpão de produção', alt: 'Galpão da Tuchê com bancadas, painéis e estrutura metálica', width: 1360, height: 612 },
  { src: IMG.interno, title: 'Atendimento e criação', alt: 'Estações de design e balcão de atendimento na sede da Tuchê', width: 1360, height: 612 },
  { src: IMG.fachada, title: 'Fachada da sede', alt: 'Sede da Tuchê com fachada branca e vermelha em Itabaiana', width: 1231, height: 1020 },
  { src: IMG.galpao, title: 'Aplicação no galpão', alt: 'Veículo em processo de adesivação no galpão da Tuchê', width: 574, height: 1020 },
];

export function StoreReveal() {
  const [index, setIndex] = useState(0);
  const view = views[index];

  function move(direction) {
    setIndex((current) => (current + direction + views.length) % views.length);
  }

  return (
    <figure className="store">
      <div className="store__media reveal-media" data-scroll-reveal>
        <img key={view.src} src={view.src} alt={view.alt} width={view.width} height={view.height} loading="lazy" decoding="async" />
      </div>
      <figcaption className="store__caption">
        <span aria-live="polite">{view.title} <span className="store__count"> · {index + 1} de {views.length}</span></span>
        <div className="photo-controls">
          <button type="button" aria-label="Foto anterior da sede" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
          <button type="button" aria-label="Próxima foto da sede" onClick={() => move(1)}><ArrowRight size={18} /></button>
        </div>
      </figcaption>
    </figure>
  );
}
