# Exemplo de Site para Eventos

Modelo de site one-page para empresas que prestam serviços para eventos: **carregadores, limpeza, segurança, garçons, recepção, bartenders, produção e copeiras**.

A marca usada é fictícia (**Prime Staff Eventos**). É só trocar nome, textos, contatos e fotos.

## Seções
- Barra de aviso e menu fixo com link ativo
- Hero com fotos, cartões flutuantes e contadores
- Faixa animada com os tipos de evento
- Serviços (8 cards com foto)
- Abas por tipo de evento, com equipe sugerida que preenche o orçamento
- Diferenciais
- Pacotes (Essencial, Completo e Grandes eventos)
- Como funciona (4 passos)
- Depoimentos em carrossel (textos de exemplo)
- Perguntas frequentes
- Orçamento "Monte sua equipe": quantidade por serviço, enviado pronto para o WhatsApp
- CTA final, rodapé com crédito "feito por Cormax Dev" e barra fixa no celular

## Cores
Navy `#0F172A`, coral `#FF5A36` e verde-água `#0EA5A4` sobre creme `#FBF8F3`.
Fotos: Unsplash (uso livre). Se alguma não carregar, aparece um fundo em degradê no lugar.

## Como personalizar
1. **WhatsApp:** em `script.js`, troque `WHATSAPP_NUMBER` (ex.: `5511912345678`).
2. **Marca e textos:** edite o `index.html`.
3. **Cores:** variáveis no topo do `styles.css` (`--coral`, `--teal`, `--ink`, `--bg`).
4. **Serviços do orçamento:** lista `SERVICOS` no `script.js`.
5. **Fotos:** troque os `src` das imagens pelas fotos reais da empresa.

## Publicar
Site estático (HTML, CSS e JS puros), sem build. Funciona direto no Vercel, Netlify ou GitHub Pages.
