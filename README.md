# Tuchê Impressão

Site em português para o portfólio e os orçamentos da Tuchê Impressão, em Itabaiana, Sergipe. React e Vite geram HTML estático para a página inicial e para os nove projetos. O navegador ativa o menu, a galeria, a visita à sede e o formulário.

## Executar

```sh
npm install
npm run dev
npm run build
npm run preview
```

O build gera `dist/`. Hospede esse diretório com suporte a `index.html` em subpastas. Defina `VITE_SITE_URL` com a origem pública, incluindo HTTPS, para gerar as URLs canônicas, as imagens de compartilhamento com URLs absolutas, o sitemap e a trilha estruturada de navegação. Com o domínio de exemplo ou sem a variável, o build omite os endereços de produção.

## Contato e orçamento

- Os dados de contato ficam em `src/config/company.js`. O WhatsApp padrão `5579999949572` aparece em dois cadastros públicos, um deles associado ao perfil oficial e ao CNPJ da sede. Confirme o número com a equipe antes de publicar ou use `VITE_WHATSAPP` para substituí-lo. Com a variável vazia, o formulário encaminha para o e-mail e o botão flutuante liga para o telefone fixo. [Econodata](https://www.econodata.com.br/consulta-empresa/20636697000107-tuche-impressao-ltda) · [Cylex](https://www.cylex.com.br/itabaiana/tuch%C3%AA-impress%C3%A3o-13177661.html)
- O endereço, o telefone fixo, o e-mail e a abertura do cadastro em 2014 aparecem nos registros públicos vinculados à sede. [Solutudo](https://www.solutudo.com.br/empresas/se/itabaiana/graficas/tuche-impressao-ltda-9109353) · [Casa dos Dados](https://casadosdados.com.br/solucao/cnpj/bruno-dos-santos-carvalho-20636697000107)
- O formulário prepara uma mensagem para o visitante revisar e enviar. As referências podem ser anexadas no WhatsApp ou no e-mail. O site estático não armazena pedidos nem arquivos.
- Serviços, portfólio, perguntas frequentes e publicações opcionais do Instagram ficam em `src/data/content.js`. Os textos de projeto descrevem o que se observa nas fotos. Para novos projetos, acrescente as fotos em WebP com versões de 480 px, 800 px e a versão de ampliação.

## Referências de design

| Referência | Diferencial observado | Aplicação na Tuchê |
| --- | --- | --- |
| [O3 Visual](https://o3visual.com.br/) | Filtros por soluções, navegação direta entre portfólio e orçamento e comparações quando há duas fotos da intervenção. | Filtros rápidos e orçamento a partir de cada projeto. |
| [Corum](https://www.corum.com.br/) | Trabalhos concretos em abertura de página, com chamadas comerciais ligadas à aplicação. | A abertura passa pela recepção, revela a fachada da Tuchê e se encaixa na seção principal do site. |
| [Moss](https://www.mossinc.com/works/) | Projetos de ambientes, varejo, feiras e eventos apresentados com escala e agrupados pelo tipo de aplicação. | Galeria assimétrica com as fotos reais em destaque e ficha própria para cada trabalho. |
| [PressOn](https://www.presson.co.uk/case-studies/pradasphere/) | Casos de impressão em grande formato explicam a demanda e as decisões de produção e instalação. | Fichas com contexto, aplicação e resultado visual observável. |
