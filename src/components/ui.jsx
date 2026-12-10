import { ArrowUpRight } from 'lucide-react';
import { quoteLink } from '../config/company';
export function Quote({ service, children = 'Solicitar orçamento', variant = 'solid', className = '' }) {
  const href = quoteLink(service); const ext = href.startsWith('http');
  return (
    <a className={`btn ${variant} ${className}`} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}<ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}
export const Marks = () => <span className="marks" aria-hidden="true"><i /><i /><i /><i /></span>;
export const CMYK = () => <div className="cmyk" aria-hidden="true"><i /><i /><i /><i /></div>;
