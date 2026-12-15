import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from 'lucide-react';
import { PORTFOLIO, projectPath } from '../data/content';
import { InstagramLink, Label, ProjectImage, Quote } from '../components/ui';
import { useScrollReveal } from '../components/useScrollReveal';

const categories = ['Todos', ...new Set(PORTFOLIO.map(({ cat }) => cat))];

export function Portfolio() {
  const [category, setCategory] = useState('Todos');
  const [selected, setSelected] = useState(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const gallery = useRef(null);
  const dialog = useRef(null);
  const hasFiltered = useRef(false);
  useScrollReveal(gallery, '.reveal-media', category);
  const items = PORTFOLIO.filter(({ cat }) => category === 'Todos' || category === cat);
  const isOpen = Boolean(selected);

  useEffect(() => {
    if (isOpen) dialog.current.showModal();
  }, [isOpen]);

  useEffect(() => {
    const list = gallery.current;
    const observer = new ResizeObserver(() => updateEdges());
    observer.observe(list);
    updateEdges();
    return () => observer.disconnect();
  }, [category]);

  useEffect(() => {
    if (!hasFiltered.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animation = gallery.current.animate?.(
      [{ opacity: 0.55, transform: 'translateY(9px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 310, easing: 'cubic-bezier(.2,.72,.28,1)' },
    );
    return () => animation?.cancel();
  }, [category]);

  function updateEdges() {
    const { scrollLeft, scrollWidth, clientWidth } = gallery.current;
    setEdges({ start: scrollLeft < 2, end: scrollLeft + clientWidth >= scrollWidth - 2 });
  }

  function filter(next) {
    if (next === category) return;
    hasFiltered.current = true;
    gallery.current.scrollLeft = 0;
    setCategory(next);
  }

  function scrollGallery(direction) {
    const first = gallery.current.firstElementChild;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(gallery.current).columnGap);
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gallery.current.scrollBy({ left: direction * (first.offsetWidth + gap), behavior: smooth ? 'smooth' : 'instant' });
  }

  function move(direction) {
    const index = items.findIndex(({ id }) => id === selected.id);
    setSelected(items[(index + direction + items.length) % items.length]);
  }

  function handleKey(event) {
    if (items.length < 2) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function quoteFromDialog() {
    dialog.current.close();
    requestAnimationFrame(() => document.getElementById('orcamento')?.focus({ preventScroll: true }));
  }

  return (
    <section id="portfolio" className="section portfolio">
      <div className="container">
        <div className="section-heading" data-scroll-reveal>
          <div><Label>Projetos realizados</Label><h2>Ideias na rua.</h2></div>
          <p>Da fachada ao veículo, veja como cada marca ganhou forma em projetos produzidos pela Tuchê.</p>
        </div>
        <div className="portfolio__toolbar">
          <div className="filters" role="group" aria-label="Categorias de projetos">
            {categories.map((name) => (
              <button key={name} type="button" aria-pressed={name === category} onClick={() => filter(name)}>{name}</button>
            ))}
          </div>
          <span className="project-count" role="status">{items.length} {items.length === 1 ? 'projeto' : 'projetos'}</span>
        </div>
        <ul className={`gallery${category === 'Todos' ? ' gallery--editorial' : ''}`} ref={gallery} onScroll={updateEdges}>
          {items.map((project) => (
            <li key={project.id} className="work">
              <button type="button" className="work__photo reveal-media" onClick={() => setSelected(project)} aria-label={`Ampliar foto: ${project.title}`}>
                <ProjectImage project={project} sizes="(max-width: 720px) 80vw, (max-width: 980px) 48vw, 55vw" />
                <span className="work__zoom" aria-hidden="true"><Plus size={22} /></span>
              </button>
              <div className="work__caption">
                <span className="work__category">{project.cat}</span>
                <h3>
                  <a href={projectPath(project.id)}>{project.name}
                    <span className="work__detail" aria-hidden="true"><ArrowUpRight size={21} /></span>
                  </a>
                </h3>
              </div>
            </li>
          ))}
        </ul>
        <div className="portfolio__foot">
          <InstagramLink>Mais projetos no Instagram</InstagramLink>
          <div className="photo-controls gallery-controls">
            <button type="button" disabled={edges.start} onClick={() => scrollGallery(-1)} aria-label="Rolar projetos para trás"><ArrowLeft size={19} /></button>
            <button type="button" disabled={edges.end} onClick={() => scrollGallery(1)} aria-label="Rolar projetos para frente"><ArrowRight size={19} /></button>
          </div>
        </div>
      </div>

      <dialog className="lightbox" ref={dialog} aria-labelledby="lightbox-title" onKeyDown={handleKey}
        onClose={() => setSelected(null)} onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        {selected && (
          <div className="lightbox__panel">
            <button className="lightbox__close" type="button" aria-label="Fechar foto ampliada" onClick={() => dialog.current.close()} autoFocus><X /></button>
            <div className="lightbox__media"><ProjectImage key={selected.id} project={selected} sizes="(max-width: 720px) 88vw, 46vw" priority /></div>
            <div className="lightbox__content">
              <Label>{selected.cat}</Label>
              <h3 id="lightbox-title" aria-live="polite">{selected.title}</h3>
              <p>{selected.solution}</p>
              <a className="text-link" href={projectPath(selected.id)}>Ver página do projeto <ArrowUpRight size={17} /></a>
              <Quote service={selected.service} project={selected.id} onClick={quoteFromDialog}>Quero um projeto como este</Quote>
              {items.length > 1 && (
                <div className="photo-controls">
                  <button type="button" aria-label="Projeto anterior" onClick={() => move(-1)}><ArrowLeft size={19} /></button>
                  <button type="button" aria-label="Próximo projeto" onClick={() => move(1)}><ArrowRight size={19} /></button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
