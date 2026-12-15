import { renderToString } from 'react-dom/server';
import App, { routeProject } from './App';
import { COMPANY, mapsLink } from './config/company';
import { FAQ, PORTFOLIO, SERVICES, projectPath } from './data/content';

export const routes = ['/', ...PORTFOLIO.map(({ id }) => projectPath(id))];

const homeTitle = 'Tuchê Impressão | Comunicação visual em Itabaiana, SE';
const homeDescription = 'Impressão em grandes formatos, fachadas comerciais, painéis em ACM e plotagem em Itabaiana, Sergipe. Conheça os projetos da Tuchê e peça seu orçamento.';

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function structuredData(path, site, project) {
  const absolute = (value) => new URL(value, site).href;
  const business = {
    '@type': 'LocalBusiness',
    ...(site && { '@id': absolute('/#tuche'), url: absolute('/'), image: absolute('/og.jpg'), logo: absolute('/logo.jpg') }),
    name: COMPANY.name,
    slogan: COMPANY.slogan,
    description: homeDescription,
    telephone: COMPANY.phoneTel,
    email: COMPANY.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      postalCode: COMPANY.address.zip,
      addressCountry: 'BR',
    },
    areaServed: { '@type': 'City', name: 'Itabaiana' },
    hasMap: mapsLink,
    sameAs: [COMPANY.instagram],
  };

  if (project) {
    if (!site) return [business];
    return [business, {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: absolute('/') },
        { '@type': 'ListItem', position: 2, name: 'Projetos', item: absolute('/#portfolio') },
        { '@type': 'ListItem', position: 3, name: project.name, item: absolute(path) },
      ],
    }];
  }

  return [
    business,
    ...SERVICES.map(({ id, name, text }) => ({
      '@type': 'Service',
      name,
      serviceType: name,
      description: text,
      ...(site && { url: absolute(`/#${id}`) }),
      provider: site ? { '@id': business['@id'] } : { '@type': 'LocalBusiness', name: COMPANY.name },
      areaServed: { '@type': 'City', name: 'Itabaiana' },
    })),
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
    },
  ];
}

export function render(path, site, year) {
  const project = routeProject(path);
  const title = project ? `${project.title} | Tuchê Impressão` : homeTitle;
  const description = project ? project.solution : homeDescription;
  const image = project?.src ?? '/og.jpg';
  const absolute = (value) => new URL(value, site).href;
  const schema = { '@context': 'https://schema.org', '@graph': structuredData(path, site, project) };
  const meta = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="pt_BR" />',
    `<meta property="og:site_name" content="${escape(COMPANY.name)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    ...(site ? [
      `<link rel="canonical" href="${escape(absolute(path))}" />`,
      `<meta property="og:url" content="${escape(absolute(path))}" />`,
      `<meta property="og:image" content="${escape(absolute(image))}" />`,
      `<meta property="og:image:alt" content="${escape(project?.alt ?? COMPANY.name)}" />`,
    ] : []),
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ');

  return { meta, body: renderToString(<App project={project} year={year} />) };
}
