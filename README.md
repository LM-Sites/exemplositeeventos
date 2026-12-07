# Exemplo de Site para Eventos

Modelo de site one-page para empresas que prestam serviços para eventos: **carregadores, limpeza, segurança, garçons, recepção, bartenders, produção e copeiras**.

A marca usada é fictícia (**Prime Staff Eventos**). É só trocar nome, textos, contatos e fotos.

## Seções
- Hero com chamada, botões e contadores
- Faixa animada com os serviços
- Sobre nós
- Serviços (8 cards)
- Diferenciais
- Como funciona (3 passos)
- Galeria (placeholders para fotos reais)
- Depoimentos (textos de exemplo)
- Chamada para o WhatsApp
- Perguntas frequentes
- Formulário de orçamento que abre o WhatsApp com o pedido preenchido
- Rodapé com crédito "feito por Cormax Dev"

## Como personalizar
1. **WhatsApp:** em `script.js`, troque `WHATSAPP_NUMBER` (ex.: `5511912345678`).
2. **Marca e textos:** edite o `index.html`.
3. **Cores:** variáveis no topo do `styles.css` (`--gold`, `--bg` etc.).
4. **Galeria:** troque os `background` das classes `.tile--a` a `.tile--f` por `url('img/foto.jpg') center/cover`.

## Publicar
Site estático (HTML, CSS e JS puros), sem build. Funciona direto no Vercel, Netlify ou GitHub Pages.
