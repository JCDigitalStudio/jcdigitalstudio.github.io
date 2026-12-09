# JC Digital Design Studio

Portfólio em português para apresentar trabalhos de design digital e modelagem 3D. O site é estático e abre direto no navegador.

[Acesse o portfólio](https://jcdigitalstudio.github.io/)

## Ver no computador

Abra `index.html` com um duplo clique. Mantenha `styles.css`, `script.js` e a pasta `assets` ao lado dele.

## Colocar seus trabalhos no site

1. Salve as imagens dos seus projetos em `assets/`. Use WebP, JPG ou PNG.
2. Em `index.html`, procure pela seção `id="projetos"`. Cada projeto está em um bloco `<article class="project">`. Troque a imagem, o texto alternativo (`alt`), o nome e a descrição. Atualize também o `aria-label` do botão de detalhes com o nome do projeto. Para adicionar um projeto, duplique um desses blocos.
3. Mantenha `data-category="3d"` para modelagem 3D ou use `data-category="digital"` para design digital. Se o projeto precisar de detalhes adicionais, use o `<template class="project-case">` da agenda como exemplo.
4. Para trocar a imagem de abertura, altere o `src` e o `alt` de `forma-hero.webp` em `index.html`.
5. Em `script.js`, coloque seu e-mail profissional entre as aspas de `studioEmail`. O botão “Enviar e-mail” aparecerá na seção de contato. A versão inicial exibe “Canal de contato em breve”.

As imagens de abertura e de Forma fluida ilustram estudos conceituais. As telas da agenda foram capturadas na aplicação com dados de demonstração.

## Publicar no GitHub Pages

O site usa o repositório `JCDigitalStudio/jcdigitalstudio.github.io`. As atualizações na raiz da branch `main` são publicadas pelo GitHub Pages. Acompanhe o andamento em **Actions** ou confira a configuração em **Settings → Pages**.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
