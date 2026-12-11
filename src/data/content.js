import interno from '../assets/interno_tuche.webp';
import entrada from '../assets/entrada_tuche.webp';
import galpao2 from '../assets/galpao_tuche_2.webp';
import galpao from '../assets/galpao_tuche.webp';
import fachada from '../assets/fachada_tuche.webp';
import honda from '../assets/projetos/honda-gloria-motos.jpeg';
import reiDaSopa from '../assets/projetos/rei-da-sopa.jpeg';
import postoRyo from '../assets/projetos/posto-ryo.jpeg';
import cajueiro from '../assets/projetos/cajueiro-park.jpeg';
import atena from '../assets/projetos/atena-centro-automotivo.jpeg';
import supermoda from '../assets/projetos/supermoda-calcados.jpeg';
import entrelacos from '../assets/projetos/entrelacos.jpeg';
import casaDeCarnes from '../assets/projetos/casa-de-carnes-j-carlos.jpeg';
import onibusItabaiana from '../assets/projetos/onibus-itabaiana.jpeg';

export const IMG = { interno, entrada, galpao2, galpao, fachada };

// Apenas serviços confirmados (Facebook oficial + fotos da sede).
export const SERVICES = [
  { id: 'grande-formato', name: 'Impressão em grandes formatos', img: interno, alt: 'Setor de criação da Tuchê com estações de design',
    text: 'Impressão em alta resolução para peças que precisam ser vistas de longe. Nosso setor de criação cuida da arte junto com você.' },
  { id: 'fachadas', name: 'Fachadas em geral', img: fachada, alt: 'Fachada da sede da Tuchê Impressão em Itabaiana',
    text: 'Fachadas que deixam o negócio reconhecível da rua. Do projeto à instalação, com a identidade da marca.' },
  { id: 'acm', name: 'Material em ACM', img: galpao2, alt: 'Painéis de ACM sobre bancadas no galpão de produção da Tuchê',
    text: 'Painéis e placas em ACM, material resistente e de acabamento limpo para uso externo e interno.' },
  { id: 'plotagem', name: 'Plotagens em geral', img: galpao, alt: 'Van recebendo adesivação no galpão da Tuchê',
    text: 'Adesivação e plotagem em superfícies diversas, incluindo veículos, como na van que aparece sendo aplicada em nosso galpão.' },
];
export const PORTFOLIO = [
  { id: 'honda-gloria-motos', cat: 'Fachadas', title: 'Fachada da Honda Glória Motos', src: honda, width: 1176, height: 1600,
    alt: 'Concessionária de esquina com faixa vermelha e logotipos da Honda nas duas frentes' },
  { id: 'rei-da-sopa', cat: 'Letreiros', title: 'Letreiro luminoso do Rei da Sopa', src: reiDaSopa, width: 1190, height: 1600,
    alt: 'Letreiro branco iluminado com uma coroa amarela sobre a entrada do restaurante à noite' },
  { id: 'posto-ryo', cat: 'Sinalização', title: 'Sinalização do Posto RYO', src: postoRyo, width: 1208, height: 1600,
    alt: 'Cobertura das bombas do posto com painéis azuis e verdes e logotipos RYO' },
  { id: 'cajueiro-park', cat: 'Sinalização', title: 'Totem do Cajueiro Park', src: cajueiro, width: 1230, height: 1600,
    alt: 'Totem branco com letras azuis na vertical e mascote do parque perto da base' },
  { id: 'atena-centro-automotivo', cat: 'Fachadas', title: 'Fachada do Centro Automotivo Atena', src: atena, width: 1196, height: 1600,
    alt: 'Fachada azul com letras brancas e placas circulares que identificam os serviços automotivos' },
  { id: 'supermoda-calcados', cat: 'Fachadas', title: 'Fachada da Supermoda Calçados', src: supermoda, width: 1206, height: 1600,
    alt: 'Fachada branca de loja com o nome Supermoda Calçados em letras azuis em relevo' },
  { id: 'entrelacos', cat: 'Fachadas', title: 'Fachada da Entrelaços', src: entrelacos, width: 1192, height: 1600,
    alt: 'Fachada branca com o logotipo da Entrelaços e réguas verticais roxas, turquesa e amarelas' },
  { id: 'casa-de-carnes-j-carlos', cat: 'Letreiros', title: 'Letreiro da Casa de Carnes J. Carlos', src: casaDeCarnes, width: 1204, height: 1600,
    alt: 'Placa preta em relevo com o nome J. Carlos e o desenho de um boi em destaque' },
  { id: 'onibus-itabaiana', cat: 'Plotagem', title: 'Plotagem do ônibus do Itabaiana', src: onibusItabaiana, width: 1202, height: 1600,
    alt: 'Ônibus azul, vermelho e branco com o escudo da Associação Olímpica de Itabaiana na lateral' },
];
export const INSTAGRAM_POSTS = []; // preencher com imagens reais das publicações (src, alt, href)
export const DIFFS = [
  ['Tudo no mesmo endereço', 'Atendimento, criação e produção funcionam na mesma sede, em Itabaiana.'],
  ['Setor de criação próprio', 'Estações de design na própria loja para ajustar a arte antes de imprimir.'],
  ['Estrutura para grandes formatos', 'Galpão amplo com bancadas de trabalho, espaço para painéis e adesivação de veículos.'],
  ['Várias soluções, um só contato', 'Impressão, fachadas, ACM e plotagem com a mesma equipe.'],
];
export const AUDIENCES = [
  ['Lojas e comércios', 'Fachada, placas em ACM e adesivação de vitrines.'],
  ['Empresas e marcas', 'Plotagem de veículos e peças de comunicação visual padronizadas.'],
  ['Eventos e campanhas', 'Impressão em grandes formatos para sinalizar e chamar atenção.'],
  ['Profissionais e pessoas físicas', 'Projetos personalizados, do pedido simples à ideia que ainda precisa de forma.'],
];
export const STEPS = [
  'Você entra em contato', 'Conta o material ou serviço desejado', 'Envia referências, medidas ou arquivos',
  'A equipe avalia a solicitação', 'Você recebe o orçamento', 'Aprovado, o serviço segue para produção',
];
