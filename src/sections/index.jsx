import { useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Building2, Layers3, MapPin, Menu, MessageCircle, Phone, Plus, Printer, Truck, X } from 'lucide-react';
import { addressLine, COMPANY, hasWhatsApp, mapsLink, telephoneLink, whatsappLink } from '../config/company';
import { FAQ, IMG, INSTAGRAM_POSTS, PORTFOLIO, projectPath, SERVICES, STEPS } from '../data/content';
import { InkMarks, InstagramLink, Label, Logo, ProjectImage, Quote } from '../components/ui';
import { StoreReveal } from './StoreReveal';
import fachada640 from '../assets/fachada_tuche-640.webp';
import fachada960 from '../assets/fachada_tuche-960.webp';

const navigation = [
  ['Serviços', '#servicos'],
  ['Projetos', '#portfolio'],
  ['Sobre a Tuchê', '#sobre'],
  ['Contato', '#contato'],
];

const serviceIcons = { fachadas: Building2, 'grande-formato': Printer, acm: Layers3, plotagem: Truck };

export function Header({ home }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const root = home ? '' : '/';

  function close() {
    setOpen(false);
  }

  function handleEscape(event) {
    if (open && event.key === 'Escape') {
      close();
      toggle.current.focus();
    }
  }

  return (
    <header className="header" onKeyDown={handleEscape}>
      <div className="container header__bar">
        <Logo href={`${root}#inicio`} />
        <button ref={toggle} className="header__toggle" type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open} aria-controls="navegacao" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navegacao" className={open ? 'header__nav is-open' : 'header__nav'} aria-label="Navegação principal">
          {navigation.map(([name, id]) => <a key={id} href={root + id} onClick={close}>{name}</a>)}
          <Quote className="header__quote" onClick={close} />
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__photo">
        <img src={IMG.fachada} srcSet={`${fachada640} 640w, ${fachada960} 960w, ${IMG.fachada} 1231w`}
          sizes="(max-width: 720px) 100vw, (max-width: 980px) 72vw, 65vw"
          alt="Fachada branca e vermelha da sede da Tuchê Impressão em Itabaiana"
          width="1231" height="1020" decoding="async" fetchpriority="high" />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <Label>Comunicação visual em Itabaiana, SE</Label>
          <h1 id="hero-title" tabIndex={-1}>
            <span className="hero__line">Sua marca</span>{' '}
            <span className="hero__line">em grande</span>{' '}
            <span className="hero__line"><em>formato.</em></span>
          </h1>
          <p>Impressão, fachadas, ACM e plotagem para levar a identidade da sua marca às ruas.</p>
          <div className="hero__actions">
            <Quote />
            <a href="#portfolio" className="button button--ghost">Conhecer projetos <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <a href="#contato" className="hero__feature">
          <span><small>Nossa sede</small><strong>{COMPANY.name}</strong></span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </a>
        <span className="hero__register" aria-hidden="true" />
      </div>
    </section>
  );
}

export function ServiceStrip() {
  return (
    <nav className="service-strip" aria-label="Atalhos para serviços">
      <div className="container service-strip__inner">
        {SERVICES.map(({ id, short }) => <a href={`#${id}`} key={id}><Plus size={16} aria-hidden="true" />{short}</a>)}
      </div>
    </nav>
  );
}

export function Services() {
  return (
    <section id="servicos" className="section services">
      <div className="container">
        <div className="section-heading" data-scroll-reveal>
          <div><Label>Soluções</Label><h2>Da ideia à aplicação.</h2></div>
          <p>Para identificar sua loja, divulgar uma campanha ou personalizar um veículo, encontre o serviço certo para o seu projeto.</p>
        </div>
        <div className="service-grid">
          {SERVICES.map((service) => {
            const Icon = serviceIcons[service.id];
            const project = PORTFOLIO.find(({ id }) => id === service.project);
            return (
              <article id={service.id} className="service" key={service.id}>
                <div className="service__media reveal-media" data-scroll-reveal>
                  {project ? <ProjectImage project={project} sizes="(max-width: 520px) 90vw, (max-width: 980px) 46vw, 48vw" />
                    : <img src={service.img} alt={service.alt} width={service.width} height={service.height} loading="lazy" decoding="async" />}
                </div>
                <div className="service__body">
                  <Icon size={25} strokeWidth={1.55} aria-hidden="true" />
                  <h3>{service.name}</h3>
                  <p>{service.text}</p>
                  <Quote service={service.id} variant="link">Orçar este serviço</Quote>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="section about">
      <div className="container">
        <div className="about__grid">
          <div className="about__copy reveal-section" data-scroll-reveal>
            <Label>Sobre a Tuchê</Label>
            <h2>Feito em<br />Itabaiana.</h2>
            <p>A Tuchê Impressão é uma empresa de comunicação visual registrada desde 2014. Na sede em Itabaiana, atendimento, criação e produção funcionam no mesmo endereço.</p>
            <blockquote>{COMPANY.slogan}</blockquote>
          </div>
          <StoreReveal />
        </div>
        <dl id="diferenciais" className="about__details">
          <div><dt>Criação na própria sede</dt><dd>Estações de design para preparar ou ajustar a arte com a equipe antes de produzir.</dd></div>
          <div><dt>Estrutura para grandes formatos</dt><dd>Galpão com bancadas para trabalhar com painéis e espaço para adesivação de veículos.</dd></div>
          <div><dt>Materiais conforme o uso</dt><dd>A escolha leva em conta a superfície, a exposição e o acabamento desejado.</dd></div>
        </dl>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="processo" className="section process">
      <div className="container process__grid">
        <div className="reveal-section" data-scroll-reveal>
          <Label>Como funciona</Label>
          <h2>Do pedido<br />à produção.</h2>
          <Quote variant="link">Começar um projeto</Quote>
        </div>
        <ol>
          {STEPS.map(({ title, text }, index) => (
            <li key={title}><span aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Questions() {
  return (
    <section id="perguntas" className="section faq">
      <div className="container faq__grid">
        <div className="reveal-section" data-scroll-reveal><Label>Antes de pedir</Label><h2>Perguntas frequentes.</h2></div>
        <div>
          {FAQ.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Plus size={21} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" className="section contact">
      <div className="container contact__grid">
        <div className="contact__copy reveal-section" data-scroll-reveal>
          <Label>Endereço e contato</Label>
          <h2>Visite a Tuchê.</h2>
          <address>
            <p><MapPin size={20} aria-hidden="true" />{addressLine}</p>
            <a href={telephoneLink}><Phone size={20} aria-hidden="true" />{COMPANY.phone}</a>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </address>
          <div className="contact__links">
            <a className="button button--outline" href={mapsLink} target="_blank" rel="noopener noreferrer">Como chegar <ArrowUpRight size={18} /></a>
            <InstagramLink>{COMPANY.instagramHandle}</InstagramLink>
          </div>
        </div>
        <figure className="contact__photo reveal-media" data-scroll-reveal>
          <img src={IMG.entrada} alt="Entrada da Tuchê com a placa Recepção e o número 1402" width="574" height="1020" loading="lazy" decoding="async" />
          <figcaption>Recepção da sede, nº 1402</figcaption>
        </figure>
        {INSTAGRAM_POSTS.length > 0 && (
          <ul className="instagram-posts">{INSTAGRAM_POSTS.map(({ src, href, alt }) => (
            <li key={href}><a href={href} target="_blank" rel="noopener noreferrer"><img src={src} alt={alt} loading="lazy" /></a></li>
          ))}</ul>
        )}
      </div>
    </section>
  );
}

export function Footer({ home, year }) {
  const root = home ? '' : '/';

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__intro">
            <Logo footer href={`${root}#inicio`} />
            <p>Comunicação visual em Itabaiana, Sergipe.</p>
          </div>
          <nav aria-label="Links do rodapé">
            <h2>Explore</h2>
            {navigation.map(([name, id]) => <a key={id} href={root + id}>{name}</a>)}
          </nav>
          <div className="footer__services">
            <h2>Serviços</h2>
            {SERVICES.map(({ id, name }) => <a key={id} href={`${root}#${id}`}>{name}</a>)}
          </div>
          <div className="footer__contact">
            <h2>Fale com a Tuchê</h2>
            <a href={telephoneLink}>{COMPANY.phone}</a>
            <InstagramLink>{COMPANY.instagramHandle}</InstagramLink>
          </div>
        </div>
        <div className="footer__base">
          <div className="footer__legal">
            <small>© {year} {COMPANY.name}</small>
            <small>Desenvolvido por <a href="https://www.instagram.com/crystallcode/" target="_blank" rel="noopener noreferrer">Crystal Code</a></small>
          </div>
          <InkMarks />
        </div>
      </div>
    </footer>
  );
}

export function FloatingQuote() {
  const Icon = hasWhatsApp ? MessageCircle : Phone;

  return (
    <a className="floating-contact" href={whatsappLink()} aria-label={hasWhatsApp ? 'Falar com a Tuchê no WhatsApp' : 'Ligar para a Tuchê'}
      target={hasWhatsApp ? '_blank' : undefined} rel={hasWhatsApp ? 'noopener noreferrer' : undefined}>
      <Icon size={24} strokeWidth={2} aria-hidden="true" />
    </a>
  );
}

export function ProjectPage({ project }) {
  const index = PORTFOLIO.indexOf(project);
  const next = PORTFOLIO[(index + 1) % PORTFOLIO.length];

  return (
    <article className="case-page">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Trilha de navegação">
          <a href="/">Início</a><span aria-hidden="true">/</span><a href="/#portfolio">Projetos</a><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span>
        </nav>
        <div className="case-page__grid">
          <div className="case-page__content">
            <Label>{project.cat}</Label>
            <h1>{project.title}</h1>
            <dl>{[['Contexto', project.need], ['Aplicação', project.solution], ['Resultado visual', project.result]].map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}</dl>
            <Quote service={project.service} project={project.id}>Quero um projeto como este</Quote>
          </div>
          <figure className="case-page__photo">
            <ProjectImage project={project} priority sizes="(max-width: 880px) 90vw, 47vw" />
            <figcaption>{project.name} · {project.cat}</figcaption>
          </figure>
        </div>
        <div className="case-page__links">
          <a className="text-link" href="/#portfolio"><ArrowLeft size={19} /> Todos os projetos</a>
          <a className="text-link" href={projectPath(next.id)}>Próximo projeto <ArrowRight size={19} /></a>
        </div>
      </div>
    </article>
  );
}
