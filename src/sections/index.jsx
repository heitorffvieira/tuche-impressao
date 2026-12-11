import { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, MapPin, Instagram, MessageCircle, ArrowUpRight } from 'lucide-react';
import { COMPANY, addressLine, mapsLink, hasWhatsApp, quoteLink } from '../config/company';
import { IMG, SERVICES, PORTFOLIO, INSTAGRAM_POSTS, DIFFS, AUDIENCES, STEPS } from '../data/content';
import { Quote, Marks, CMYK } from '../components/ui';
import logo from '../assets/logo_tuche.png';

const NAV = [['Início', '#inicio'], ['Sobre', '#sobre'], ['Serviços', '#servicos'], ['Portfólio', '#portfolio'], ['Diferenciais', '#diferenciais'], ['Contato', '#contato']];
const Logo = () => <img className="logo" src={logo} alt="Tuchê Impressão" width="176" height="58" />;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <a href="#inicio" aria-label="Tuchê Impressão, ir ao início"><Logo /></a>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Principal">
          {NAV.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
          <Quote className="nav-cta">Solicitar orçamento</Quote>
        </nav>
        <button className="burger" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="wrap hero">
      <div>
        <h1 aria-label="Sua ideia ganha forma. Sua marca ganha destaque.">
          {['Sua ideia', 'ganha forma.', 'Sua marca', 'ganha destaque.'].map((l, i) => (
            <span className="ln-w" key={l} aria-hidden="true"><span className={`ln ${i > 1 ? 'red' : ''}`}>{l}</span></span>
          ))}
        </h1>
        <p className="lead fade">Impressão e comunicação visual para transformar projetos em experiências que chamam atenção.</p>
        <div className="row fade">
          <a className="btn solid" href="#servicos">Conheça nossos serviços</a>
          <Quote variant="line">Solicite um orçamento</Quote>
        </div>
        <p className="loc fade"><MapPin size={16} aria-hidden="true" /> Itabaiana, Sergipe · Impressão em grandes formatos, fachadas, ACM e plotagens</p>
      </div>
      <div className="frame hero-photo">
        <Marks />
        <img src={IMG.fachada} alt="Fachada da Tuchê Impressão em Itabaiana, com letreiro e o lema O que fazemos você vê todo dia" width="1231" height="1020" fetchpriority="high" data-par />
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="sec">
      <CMYK />
      <div className="wrap about">
        <div className="frame"><Marks /><img src={IMG.interno} alt="Recepção e setor de criação da Tuchê, com estações de design e bancada de atendimento" width="1360" height="612" loading="lazy" data-par /></div>
        <div>
          <h2>Muito além da impressão: soluções que dão vida às suas ideias.</h2>
          <p>A Tuchê é uma empresa de comunicação visual de Itabaiana. Trabalhamos com impressão em grandes formatos, fachadas, material em ACM e plotagens, com criatividade e atenção ao que cada cliente precisa.</p>
          <p>Quem passa pela nossa sede encontra tudo no mesmo lugar: atendimento, setor de criação e um galpão de produção. Se você tem uma ideia, a gente ajuda a dar forma a ela.</p>
          <blockquote className="slogan">{COMPANY.slogan}</blockquote>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="servicos" className="sec dark">
      <div className="wrap">
        <h2>O que a Tuchê faz por você</h2>
        <div className="svc-grid">
          {SERVICES.map((s) => (
            <article className="svc" key={s.id}>
              <img src={s.img} alt={s.alt} loading="lazy" width="600" height="400" />
              <div><h3>{s.name}</h3><p>{s.text}</p><Quote service={s.name} variant="line light">Pedir orçamento</Quote></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Portfolio() {
  const [cat, setCat] = useState('Todos'); const [open, setOpen] = useState(null); const ref = useRef(null);
  const galleryRef = useRef(null);
  const cats = ['Todos', ...new Set(PORTFOLIO.map((p) => p.cat))];
  const items = PORTFOLIO.filter((p) => cat === 'Todos' || p.cat === cat);
  useEffect(() => { const d = ref.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);

  function selectCategory(category) {
    if (category === cat) return;
    galleryRef.current.scrollLeft = 0;
    setCat(category);
  }

  return (
    <section id="portfolio" className="sec">
      <div className="wrap">
        <h2>Ideias que saíram do papel.</h2>
        <div className="filters" role="group" aria-label="Filtrar por categoria">
          {cats.map((c) => <button key={c} className={c === cat ? 'on' : ''} aria-pressed={c === cat} onClick={() => selectCategory(c)}>{c}</button>)}
        </div>
        <ul ref={galleryRef} className="gal">
          {items.map((p) => (
            <li key={p.id}>
              <button onClick={() => setOpen(p)} aria-label={`Ampliar: ${p.title}`} aria-describedby={`categoria-${p.id}`}>
                <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" />
                <span>{p.title}<small id={`categoria-${p.id}`}>{p.cat}</small></span>
              </button>
            </li>
          ))}
        </ul>
        <p className="more">Mais projetos no nosso Instagram. <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer">{COMPANY.instagramHandle}</a></p>
      </div>
      <dialog ref={ref} className="lb" aria-label="Imagem ampliada" onClose={() => setOpen(null)} onClick={(e) => e.target === ref.current && setOpen(null)}>
        {open && <figure><img src={open.src} alt={open.alt} /><figcaption>{open.title}</figcaption></figure>}
        <button className="lb-x" aria-label="Fechar" onClick={() => setOpen(null)}><X /></button>
      </dialog>
    </section>
  );
}

export function Diffs() {
  return (
    <section id="diferenciais" className="sec mist">
      <div className="wrap">
        <div className="frame wide"><img src={IMG.galpao2} alt="Galpão da Tuchê com bancadas vermelhas, painéis e estrutura metálica" width="1360" height="612" loading="lazy" data-par /></div>
        <h2>Por que escolher a Tuchê</h2>
        <ul className="diffs">{DIFFS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </div>
    </section>
  );
}

export function Audience() {
  return (
    <section className="sec">
      <div className="wrap aud">
        <h2>Para quem são nossas soluções?</h2>
        <dl>{AUDIENCES.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="sec mist">
      <div className="wrap">
        <h2>Como pedir seu orçamento</h2>
        <ol className="steps">{STEPS.map((s) => <li key={s}>{s}</li>)}</ol>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>Tem um projeto em mente? Vamos tirar ele do papel.</h2>
        <p>Conte para a Tuchê o que você precisa e encontre a solução ideal para o seu projeto.</p>
        <Quote variant="white">{hasWhatsApp ? 'Solicitar orçamento pelo WhatsApp' : `Ligar para ${COMPANY.phone}`}</Quote>
      </div>
    </section>
  );
}

export function InstagramSection() {
  return (
    <section className="sec">
      <div className="wrap">
        <h2>Acompanhe nossos trabalhos.</h2>
        <p className="lead">Os projetos mais recentes aparecem primeiro no nosso Instagram.</p>
        {INSTAGRAM_POSTS.length > 0 && (
          <ul className="ig">{INSTAGRAM_POSTS.map((p) => <li key={p.href}><a href={p.href} target="_blank" rel="noopener noreferrer"><img src={p.src} alt={p.alt} loading="lazy" /></a></li>)}</ul>
        )}
        <a className="btn line" href={COMPANY.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={18} aria-hidden="true" /> Ver {COMPANY.instagramHandle}</a>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" className="sec mist">
      <div className="wrap contact">
        <div>
          <h2>Venha conhecer a Tuchê</h2>
          <address>
            <p><MapPin size={18} aria-hidden="true" /> {addressLine}</p>
            <p><Phone size={18} aria-hidden="true" /> <a href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phone}</a></p>
            {hasWhatsApp && <p><MessageCircle size={18} aria-hidden="true" /> <a href={quoteLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>}
            {COMPANY.email && <p><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>}
            {COMPANY.hours && <p>{COMPANY.hours}</p>}
            <p><Instagram size={18} aria-hidden="true" /> <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer">{COMPANY.instagramHandle}</a></p>
          </address>
          <a className="btn solid" href={mapsLink} target="_blank" rel="noopener noreferrer">Abrir no Google Maps <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <figure className="frame"><Marks /><img src={IMG.entrada} alt="Entrada da Tuchê, com a placa Recepção e o número 1402" width="574" height="1020" loading="lazy" /><figcaption>Entrada pela Recepção, nº 1402.</figcaption></figure>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <div><span className="logo-tile"><Logo /></span><p>Comunicação visual em Itabaiana: impressão em grandes formatos, fachadas, ACM e plotagens.</p></div>
        <nav aria-label="Rodapé"><h3>Navegação</h3>{NAV.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        <div><h3>Serviços</h3>{SERVICES.map((s) => <p key={s.id}>{s.name}</p>)}</div>
        <div><h3>Contato</h3><p>{addressLine}</p><p><a href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phone}</a></p><p><a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer">{COMPANY.instagramHandle}</a></p></div>
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} {COMPANY.name}. Todos os direitos reservados.</p>
    </footer>
  );
}

export function FloatingQuote() {
  const Icon = hasWhatsApp ? MessageCircle : Phone;
  return <a className="fab" href={quoteLink()} aria-label={hasWhatsApp ? 'Falar no WhatsApp' : 'Ligar para a Tuchê'} {...(hasWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><Icon aria-hidden="true" /></a>;
}
