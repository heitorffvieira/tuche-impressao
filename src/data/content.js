import interno from '../assets/interno_tuche.webp';
import entrada from '../assets/entrada_tuche.webp';
import galpao2 from '../assets/galpao_tuche_2.webp';
import galpao from '../assets/galpao_tuche.webp';
import fachada from '../assets/fachada_tuche.webp';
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
// Para adicionar trabalhos entregues: inclua { id, cat, title, src, alt } aqui.
export const PORTFOLIO = [
  { id: 1, cat: 'Plotagem', title: 'Adesivação de van em andamento', src: galpao, alt: 'Profissional aplicando adesivo em uma van dentro do galpão da Tuchê', tall: true },
  { id: 2, cat: 'Fachadas', title: 'Fachada da sede da Tuchê', src: fachada, alt: 'Fachada vermelha e cinza da Tuchê Impressão com o letreiro da marca' },
  { id: 3, cat: 'ACM', title: 'Painéis em ACM em produção', src: galpao2, alt: 'Painéis de ACM e bancadas vermelhas no galpão da Tuchê' },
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
