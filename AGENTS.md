# AGENTS.md

Este arquivo orienta agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

Implementação de um clone do [TabNews](https://tabnews.com.br) feita como parte do [curso.dev](https://curso.dev), desenvolvida com auxílio de IA.

- Repositório: https://github.com/gr3gjr/clone-tab-news-ia
- Idioma do projeto: português (pt-BR) — use pt-BR em textos da interface, mensagens de commit e documentação.

## Stack

- **Next.js** com **App Router** (diretório `app/`)
- **React**
- **JavaScript** (sem TypeScript)
- Gerenciador de pacotes: **npm**

As versões exatas estão no `package.json`.

## Comandos

```bash
npm install      # instala dependências
npm run dev      # servidor de desenvolvimento (http://localhost:3000)
npm run build    # build de produção
npm run start    # serve o build de produção
npm test         # faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor
```

## Estrutura

Rotas seguem as convenções do App Router: páginas em `app/<rota>/page.js` e rotas de API em `app/api/<rota>/route.js`.

## Convenções

- Mensagens de commit em português, no imperativo (ex.: "Adiciona página de login").
- Branch principal: `main`.
