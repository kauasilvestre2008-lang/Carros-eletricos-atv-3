# 🚗 Carros Elétricos

Projeto desenvolvido para a disciplina de **Linguagem de Script para Web**, do IFTM – Campus Uberaba Parque Tecnológico.

**Aluno:** Kauã Silvestre Vilas Boas

**Site:** https://kauasilvestre2008-lang.github.io/Carros-eletricos-atv-3/  
**Repositório:** https://github.com/kauasilvestre2008-lang/Carros-eletricos-atv-3


## 📌 Sobre o projeto

O site apresenta informações sobre carros elétricos, incluindo suas características, formas de recarga e tipos de bateria.

O projeto foi desenvolvido em três etapas, utilizando HTML, CSS e JavaScript. Ao longo das atividades, foram adicionadas melhorias no visual, acessibilidade, SEO e funcionalidades interativas.

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- JSON
- LocalStorage

## 📚 Atividades desenvolvidas

### Atividade 1 – HTML e CSS

- Estrutura do site com HTML semântico.
- Menu de navegação e divisão em seções.
- Tabela comparativa e formulário com validação.
- Barra lateral.
- Layout com CSS Grid.
- Design responsivo, usando tons de verde e pêssego.
- Recursos de acessibilidade, como foco visível, navegação por teclado e link para pular ao conteúdo.
- Validação do código pelo W3C (prints salvos na pasta `prints/`).

### Atividade 2 – SEO

- Título e descrição próprios em cada página.
- Links canonical.
- Configurações Open Graph para compartilhamento.
- Favicon.
- Arquivos `robots.txt` e `sitemap.xml`.
- Imagens otimizadas com texto alternativo.
- Criação da página `recarga-de-carro-eletrico.html`.
- Criação da página `bateria-de-carro-eletrico.html`.
- Tabela comparativa entre baterias NMC e LFP.
- Links internos entre as páginas.
- Documentação das alterações no arquivo `SEO.md`.

### Atividade 3 – Catálogo dinâmico

Foi criada a página `catalogo.html`, que utiliza JavaScript para carregar os dados dos veículos a partir do arquivo `dados.json`.

O catálogo possui:

- Busca por nome, fabricante e características.
- Filtro por categoria.
- Ordenação por nome, preço e autonomia.
- Resumo com quantidade de veículos, preço médio, menor e maior preço e autonomia média.
- Sistema de favoritos com salvamento no `localStorage`.
- Mensagem quando nenhum veículo é encontrado.
- Contador acessível com `aria-live`.

Também foram utilizados `fetch`, `async/await`, `<template>`, `textContent` e `reduce()`.

O carregamento dos dados possui tratamento de erros e uma mensagem caso ocorra algum problema.

## 📂 Estrutura do projeto

```text
Carros-eletricos-atv-3/
│
├── index.html
├── recarga-de-carro-eletrico.html
├── bateria-de-carro-eletrico.html
├── catalogo.html
├── dados.json
├── robots.txt
├── sitemap.xml
├── favicon.ico
├── SEO.md
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── catalogo.js
│
├── images/   (carro-eletrico, eletroposto, bateria, og-image, favicons)
│
└── prints/
```