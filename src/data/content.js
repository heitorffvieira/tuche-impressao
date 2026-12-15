import interno from '../assets/interno_tuche.webp';
import entrada from '../assets/entrada_tuche.webp';
import galpao2 from '../assets/galpao_tuche_2.webp';
import galpao from '../assets/galpao_tuche.webp';
import fachada from '../assets/fachada_tuche.webp';

export const IMG = { interno, entrada, galpao2, galpao, fachada };

const photos = import.meta.glob('../assets/projetos/*.webp', { eager: true, import: 'default' });

export const SERVICES = [
  { id: 'fachadas', name: 'Fachadas comerciais', short: 'Fachadas', project: 'honda-gloria-motos',
    text: 'Identifique seu negócio da rua com uma fachada que aplica as cores, o nome e os elementos da sua marca.' },
  { id: 'grande-formato', name: 'Impressão em grandes formatos', short: 'Grandes formatos', img: interno,
    alt: 'Estações de design no setor de criação da Tuchê', width: 1360, height: 612,
    text: 'Dê escala à sua arte para peças publicitárias, vitrines e campanhas que precisam ser vistas de longe.' },
  { id: 'acm', name: 'Painéis e placas em ACM', short: 'ACM', img: galpao2,
    alt: 'Bancadas e painéis no galpão de produção da Tuchê', width: 1360, height: 612,
    text: 'Use painéis e placas de alumínio composto para revestir, identificar e dar acabamento a áreas internas e externas.' },
  { id: 'plotagem', name: 'Plotagem e adesivação', short: 'Plotagem', project: 'onibus-itabaiana',
    text: 'Aplique sua identidade em veículos, vitrines e outras superfícies com adesivos preparados para cada aplicação.' },
];

const projects = [
  { id: 'honda-gloria-motos', cat: 'Fachadas', name: 'Honda Glória Motos', title: 'Fachada da Honda Glória Motos',
    service: 'fachadas', width: 1176, height: 1600, position: '50% 45%',
    alt: 'Concessionária de esquina com faixa vermelha e logotipos da Honda nas duas frentes',
    need: 'Identificar uma concessionária com visibilidade por duas ruas.',
    solution: 'Uma faixa vermelha contorna a esquina e recebe a assinatura Honda em ambas as frentes.',
    result: 'A identidade visual acompanha a geometria do prédio e marca os dois lados da fachada.' },
  { id: 'casa-de-carnes-j-carlos', cat: 'Letreiros', name: 'Casa de Carnes J. Carlos', title: 'Letreiro da Casa de Carnes J. Carlos',
    service: 'fachadas', width: 1204, height: 1600, position: '50% 44%',
    alt: 'Placa preta em relevo com o nome J. Carlos e o desenho de um boi em destaque',
    need: 'Identificar a casa de carnes na entrada.',
    solution: 'Um letreiro escuro com nome e símbolo em destaque, cercado por um contorno luminoso.',
    result: 'O contraste realça o nome e a silhueta da placa sobre a entrada.' },
  { id: 'entrelacos', cat: 'Fachadas', name: 'Entrelaços', title: 'Fachada da Entrelaços',
    service: 'fachadas', width: 1192, height: 1600, position: '50% 44%',
    alt: 'Fachada branca da Entrelaços com réguas verticais roxas, turquesa e amarelas',
    need: 'Aplicar a identidade colorida da marca à fachada.',
    solution: 'Réguas verticais em várias cores compõem um painel ao lado do nome aplicado sobre fundo branco.',
    result: 'A composição conserva a leitura do logotipo e usa a cor para destacar o volume do imóvel.' },
  { id: 'posto-ryo', cat: 'Sinalização', name: 'Posto RYO', title: 'Sinalização do Posto RYO',
    service: 'acm', width: 1208, height: 1600, position: '50% 45%',
    alt: 'Cobertura das bombas do posto com painéis azuis e verdes e logotipos RYO',
    need: 'Dar visibilidade à marca na cobertura da área de abastecimento.',
    solution: 'Painéis azuis e verdes repetem a marca em faces diferentes da cobertura.',
    result: 'A sinalização contorna a estrutura e mantém a identidade visível de mais de um ângulo.' },
  { id: 'onibus-itabaiana', cat: 'Plotagem', name: 'Associação Olímpica de Itabaiana', title: 'Plotagem do ônibus do Itabaiana',
    service: 'plotagem', width: 1202, height: 1600, position: '50% 47%',
    alt: 'Ônibus azul, vermelho e branco com o escudo da Associação Olímpica de Itabaiana na lateral',
    need: 'Levar a identidade do clube para o ônibus.',
    solution: 'Plotagem em azul, vermelho e branco com o escudo em escala ampliada.',
    result: 'O conjunto destaca o escudo e integra as cores do clube à carroceria.' },
  { id: 'rei-da-sopa', cat: 'Letreiros', name: 'Rei da Sopa', title: 'Letreiro luminoso do Rei da Sopa',
    service: 'fachadas', width: 1190, height: 1600, position: '50% 46%',
    alt: 'Letreiro branco iluminado com uma coroa amarela sobre a entrada do restaurante à noite',
    need: 'Identificar o restaurante também durante a noite.',
    solution: 'Um letreiro luminoso combina o nome em branco com a coroa amarela sobre a entrada.',
    result: 'A iluminação mantém o nome e o símbolo legíveis sobre o fundo escuro.' },
  { id: 'cajueiro-park', cat: 'Sinalização', name: 'Cajueiro Park', title: 'Totem do Cajueiro Park',
    service: 'acm', width: 1230, height: 1600, position: '50% 52%',
    alt: 'Totem branco com letras azuis na vertical e mascote do parque perto da base',
    need: 'Identificar o parque no acesso externo.',
    solution: 'O nome ocupa a face vertical do totem, com as cores da marca e o mascote junto à base.',
    result: 'O formato eleva a identificação do parque acima dos elementos mais baixos do entorno.' },
  { id: 'atena-centro-automotivo', cat: 'Fachadas', name: 'Centro Automotivo Atena', title: 'Fachada do Centro Automotivo Atena',
    service: 'fachadas', width: 1196, height: 1600, position: '50% 35%',
    alt: 'Fachada azul com letras brancas e placas circulares que identificam os serviços automotivos',
    need: 'Identificar o centro automotivo e orientar sobre os serviços na entrada.',
    solution: 'Letras brancas sobre fundo azul identificam a empresa, acompanhadas por pictogramas na lateral.',
    result: 'A fachada dá destaque ao nome e deixa as informações complementares próximas ao acesso.' },
  { id: 'supermoda-calcados', cat: 'Fachadas', name: 'Supermoda Calçados', title: 'Fachada da Supermoda Calçados',
    service: 'fachadas', width: 1206, height: 1600, position: '50% 41%',
    alt: 'Fachada branca de loja com o nome Supermoda Calçados em letras azuis em relevo',
    need: 'Identificar a loja acima da vitrine.',
    solution: 'O nome em letras azuis em relevo se destaca sobre a superfície branca.',
    result: 'O alto contraste separa a leitura do letreiro do movimento da vitrine.' },
];

export const PORTFOLIO = projects.map((project) => {
  const base = `../assets/projetos/${project.id}`;
  const src = photos[`${base}.webp`];
  return {
    ...project,
    src,
    preview: photos[`${base}-480.webp`],
    srcSet: `${photos[`${base}-480.webp`]} 480w, ${photos[`${base}-800.webp`]} 800w, ${src} ${project.width}w`,
  };
});

export const INSTAGRAM_POSTS = [];

export const STEPS = [
  { title: 'Conte o que você precisa', text: 'Envie a ideia, o local de aplicação, as medidas aproximadas e suas referências.' },
  { title: 'Alinhe os detalhes', text: 'A equipe avalia a aplicação, conversa com você sobre a arte e prepara o orçamento.' },
  { title: 'Aprove para produzir', text: 'Com o orçamento aprovado, o projeto segue para produção. Quando houver instalação, combine a execução com a equipe.' },
];

export const FAQ = [
  ['Quais serviços a Tuchê oferece?', 'A Tuchê faz impressão em grandes formatos para comunicação visual e materiais publicitários, fachadas comerciais, painéis e placas em ACM e plotagem. O portfólio também mostra aplicações em letreiros, totens e sinalização.'],
  ['Como faço para pedir um orçamento?', 'Selecione o serviço no formulário e informe o que já souber sobre medidas, quantidade e local de aplicação. Ao continuar, o site monta uma mensagem para você revisar e enviar pelo canal indicado.'],
  ['Posso pedir orçamento sem ter a arte pronta?', 'Sim. Envie sua ideia ou referências. A Tuchê tem um setor de criação que pode avaliar o que precisa ser preparado antes da produção.'],
  ['O que é ACM?', 'ACM é um painel de alumínio composto. Pode ser usado em revestimentos, placas e fachadas. Informe onde a peça será instalada para que a equipe avalie a aplicação.'],
  ['Onde fica a Tuchê Impressão?', 'A sede fica na Rua Francisco Bragança, 1402, no bairro Bananeiras, em Itabaiana, Sergipe. Para entregas ou instalações em outras cidades, consulte a equipe ao pedir o orçamento.'],
];

export const projectPath = (id) => `/projetos/${id}/`;
