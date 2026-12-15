import { createContext, useContext } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { COMPANY } from '../config/company';
import logo from '../assets/marca-tuche.png';

export const QuoteContext = createContext(null);

export function Logo({ href, footer = false }) {
  return (
    <a className={footer ? 'brand brand--footer' : 'brand'} href={href} aria-label="Tuchê Impressão, início">
      <img src={logo} alt="" width="383" height="128" />
    </a>
  );
}

export function Quote({ service, project, children = 'Solicitar orçamento', variant = 'accent', className = '', onClick }) {
  const selectQuote = useContext(QuoteContext);
  const query = new URLSearchParams();
  if (service) query.set('servico', service);
  if (project) query.set('projeto', project);
  const href = selectQuote ? '#orcamento' : `/${query.size ? `?${query}` : ''}#orcamento`;

  return (
    <a className={`button button--${variant} ${className}`} href={href}
      onClick={() => { selectQuote?.(service, project); onClick?.(); }}>
      {children}<ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

export function Label({ children, className = '' }) {
  return <p className={`section-label ${className}`}>{children}</p>;
}

export function ProjectImage({ project, sizes = '(max-width: 720px) 80vw, 45vw', priority = false, className }) {
  return (
    <img className={className} src={project.preview} srcSet={project.srcSet} sizes={sizes}
      alt={project.alt} width={project.width} height={project.height} decoding="async"
      loading={priority ? 'eager' : 'lazy'} fetchpriority={priority ? 'high' : undefined}
      style={{ objectPosition: project.position }} />
  );
}

export function InstagramLink({ children = 'Ver no Instagram', className = 'text-link' }) {
  return (
    <a className={className} href={COMPANY.instagram} target="_blank" rel="noopener noreferrer">
      <Instagram size={18} aria-hidden="true" />{children}<ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

export function InkMarks() {
  return <span className="ink-marks" aria-hidden="true"><i /><i /><i /><i /></span>;
}
