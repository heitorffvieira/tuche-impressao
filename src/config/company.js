// Dados centrais da empresa. Só preencha o que foi confirmado com a Tuchê.
export const COMPANY = {
  name: 'Tuchê Impressão',
  slogan: 'O que fazemos você vê todo dia!', // texto da fachada
  instagram: 'https://www.instagram.com/tucheimpressao/',
  instagramHandle: '@tucheimpressao',
  phone: '(79) 3431-4290', // logotipo oficial + cadastros públicos
  phoneTel: '+557934314290',
  whatsapp: '', // PENDENTE: só dígitos com DDI, ex.: 5579999999999
  email: '',    // PENDENTE
  hours: '',    // PENDENTE
  address: { street: 'Rua Francisco Bragança, 1402', district: 'Bananeiras', city: 'Itabaiana', state: 'SE', zip: '49501-590' },
};
const a = COMPANY.address;
export const addressLine = `${a.street} – ${a.district}, ${a.city}/${a.state} – CEP ${a.zip}`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.street}, ${a.district}, ${a.city} - ${a.state}, ${a.zip}`)}`;
export const hasWhatsApp = Boolean(COMPANY.whatsapp);
// Sem WhatsApp configurado, o botão liga para o telefone confirmado (nada é simulado).
export function quoteLink(service) {
  const msg = service
    ? `Olá! Conheci o site da Tuchê Impressão e gostaria de solicitar um orçamento de: ${service}.`
    : 'Olá! Conheci o site da Tuchê Impressão e gostaria de solicitar um orçamento.';
  return hasWhatsApp ? `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}` : `tel:${COMPANY.phoneTel}`;
}
