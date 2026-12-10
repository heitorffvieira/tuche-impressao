# Tuchê Impressão — site (React + Vite + GSAP)
## Executar
```
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist
```
## Antes de publicar (pendências reais)
1. `src/config/company.js`: preencher `whatsapp` (só dígitos, ex.: 5579999999999), `email` e `hours`. Sem WhatsApp, os botões de orçamento ligam para (79) 3431-4290.
2. Trocar `SEU-DOMINIO.com.br` em `.env`, `public/robots.txt` e `public/sitemap.xml`.
3. Portfólio e Instagram: adicionar fotos reais de trabalhos entregues em `src/data/content.js` (`PORTFOLIO`, `INSTAGRAM_POSTS`). Hoje só há fotos da sede (não havia acesso às publicações).
4. Serviços: só os confirmados estão no ar (grandes formatos, fachadas, ACM, plotagens). Incluir outros após validar com a empresa.
5. Conferir com a empresa: existe um segundo cadastro público "Tuche Impressões" (Rua Brasiliano Antônio de Góis, 158). Não foi usado.
