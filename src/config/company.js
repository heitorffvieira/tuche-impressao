export const COMPANY = {
  name: 'Tuchê Impressão',
  slogan: 'O que fazemos você vê todo dia!',
  instagram: 'https://www.instagram.com/tucheimpressao/',
  instagramHandle: '@tucheimpressao',
  phone: '(79) 3431-4290',
  phoneTel: '+557934314290',
  whatsapp: (import.meta.env.VITE_WHATSAPP ?? '5579999949572').trim(),
  email: 'tucheimpressao@gmail.com',
  address: {
    street: 'Rua Francisco Bragança, 1402',
    district: 'Bananeiras',
    city: 'Itabaiana',
    state: 'SE',
    zip: '49501-590',
  },
};

const { street, district, city, state, zip } = COMPANY.address;
export const addressLine = `${street}, ${district} — ${city}/${state}, CEP ${zip}`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine)}`;
export const hasWhatsApp = /^[1-9]\d{9,14}$/.test(COMPANY.whatsapp);
export const telephoneLink = `tel:${COMPANY.phoneTel}`;

export function whatsappLink(message = 'Olá! Conheci a Tuchê Impressão pelo site e gostaria de pedir um orçamento.') {
  return hasWhatsApp
    ? `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`
    : telephoneLink;
}

export function quoteMessage({ name, service, dimensions, quantity, description, project }) {
  return [
    `Olá! Sou ${name} e gostaria de pedir um orçamento à Tuchê Impressão.`,
    `Serviço: ${service}`,
    project && `Projeto de referência: ${project}`,
    dimensions && `Dimensões: ${dimensions}`,
    quantity && `Quantidade: ${quantity}`,
    description && `Detalhes: ${description}`,
  ].filter(Boolean).join('\n');
}
