# Portfólio — Victor Mouza

Site pessoal publicado em https://omagnetfirel.github.io/my-portfolio/

HTML, CSS e JavaScript puros, sem build. Interface em português e inglês (botão PT/EN no topo ou ?lang=en na URL).

- site/index.html: conteúdo (o texto em português fica no próprio HTML)
- site/main.js: textos em inglês e troca de idioma
- site/styles.css: estilos e animações (parallax e aparição ao rolar usam animações ligadas à rolagem, com reserva em JS)

Para ver localmente:

```bash
python -m http.server 8000 --directory site
```

O deploy é feito pelo workflow .github/workflows/pages.yml a cada push na main.

A versão anterior do site (React, trabalhos de Fundamentos da Web) continua no histórico do git.