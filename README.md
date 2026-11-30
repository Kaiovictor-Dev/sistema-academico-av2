# Sistema Acadêmico Simplificado

**AV2 Projeto Integrado.** API REST com Node.js e Express (dados em memória) consumida por um front-end em React com Next.js.

O usuário abre o front e vê **alunos, cursos e professores vindos da API**. O fluxo completo da avaliação é:

```
ARRAY (dados) -> EXPRESS (rotas) -> JSON (resposta) -> FETCH (consumo) -> REACT (estado) -> TELA (renderização)
```

## Contexto

Trabalho da **UNI7 (Centro Universitário 7 de Setembro)**, 4º semestre. Ele integra as duas disciplinas do semestre, **Front End** e **Back End**, ministradas pelo mesmo professor, **Ronaldo Cysne**. Por isso, no sistema, os "cursos" cadastrados são essas duas disciplinas e o professor cadastrado é o Ronaldo Cysne.

## Grupo

| Nome | RA | GitHub |
|---|---|---|
| Francisco Thomas de Souza Rodrigues | 56054500 | [@thomasd777](https://github.com/thomasd777) |
| Gabriel Minerva Castro | 56054168 | [@Minervacoder](https://github.com/Minervacoder) |
| Kaio Victor Castro Do Carmo | 56054193 | [@Kaiovictor-Dev](https://github.com/Kaiovictor-Dev) |

## Tecnologias

| Parte | Tecnologia | Porta |
|---|---|---|
| Backend | Node.js, Express, CORS, ES Modules | 3001 |
| Frontend | Next.js (App Router), React, three.js, framer-motion | 3000 |

Os dados ficam em **arrays em memória**, sem banco de dados. Ao reiniciar o backend, tudo volta ao estado inicial.

## Estrutura

```
projeto-avaliacao/
├── backend/
│   ├── package.json
│   └── index.js                 Express, CORS, 3 arrays e as 11 rotas
└── frontend/
    ├── app/
    │   ├── page.jsx             Home
    │   ├── alunos/page.jsx      Página de alunos
    │   ├── cursos/page.jsx      Página de cursos
    │   └── professores/page.jsx Página de professores
    └── components/
        ├── AlunoCard.jsx
        ├── CursoCard.jsx
        └── ProfessorCard.jsx
```

## Como executar (passo a passo)

### Pré-requisitos

- **Node.js 20.9 ou superior** (confira com `node -v`)
- npm (já vem com o Node)
- Conexão com a internet na primeira execução do front (a fonte é baixada do Google Fonts)

### 1. Clonar o repositório

```bash
git clone https://github.com/Kaiovictor-Dev/sistema-academico-av2.git
cd sistema-academico-av2
```

### 2. Subir o backend (terminal 1)

```bash
cd backend
npm install
npm run dev
```

Deve aparecer `API rodando em http://localhost:3001`. Deixe esse terminal aberto.

### 3. Subir o frontend (terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Quando aparecer `Ready`, abra **http://localhost:3000** no navegador.

> O backend precisa estar rodando antes de abrir o front. Se não estiver, as páginas mostram a mensagem "Não foi possível falar com a API" com um botão para tentar de novo.

## Como testar

### Pelo front (mais rápido)

1. Abra http://localhost:3000. Os três blocos (ALUNOS, CURSOS, PROFESSORES) mostram a quantidade de registros **vinda da API**, e o indicador "API online" fica verde.
2. Clique em **Visualizar** em cada bloco. Os dados aparecem em cards.
3. Em **Alunos**, clique em **Novo aluno**, preencha nome e curso e confirme (POST). Depois use **Editar** (PUT) e **Excluir** (DELETE) em qualquer card.
4. Em **Cursos** e **Professores**, use o botão **Novo** para cadastrar (POST).
5. Em todas as páginas, a faixa escura **"Últimas requisições à API"** mostra as últimas 4 chamadas, com método, URL e status (por exemplo `POST http://localhost:3001/alunos  201 OK`).

### Pelo Thunder Client (testar a API isoladamente)

Com o backend rodando, teste cada rota conferindo **status**, **JSON retornado**, **ID gerado** e **alteração no array**.

| # | Método | URL | Body (JSON) | Esperado |
|---|---|---|---|---|
| 1 | GET | `http://localhost:3001/alunos` | | 200 e lista de alunos |
| 2 | POST | `http://localhost:3001/alunos` | `{"nome":"Bia","curso":"Front End"}` | 201 e aluno com id 4 |
| 3 | GET | `http://localhost:3001/alunos/4` | | 200 e a Bia |
| 4 | PUT | `http://localhost:3001/alunos/4` | `{"nome":"Beatriz","curso":"Back End"}` | 200 e aluno atualizado |
| 5 | DELETE | `http://localhost:3001/alunos/4` | | 200 e mensagem de exclusão |
| 6 | GET | `http://localhost:3001/alunos/99` | | 404 |
| 7 | POST | `http://localhost:3001/alunos` | `{}` | 400 (faltam nome e curso) |
| 8 | GET | `http://localhost:3001/cursos` | | 200 e lista de cursos |
| 9 | GET | `http://localhost:3001/cursos/1` | | 200 e o curso 1 |
| 10 | POST | `http://localhost:3001/cursos` | `{"nome":"Banco de Dados","duracao":"1 semestre"}` | 201 e curso com id 3 |
| 11 | GET | `http://localhost:3001/professores` | | 200 e lista de professores |
| 12 | GET | `http://localhost:3001/professores/1` | | 200 e o professor 1 |
| 13 | POST | `http://localhost:3001/professores` | `{"nome":"Maria","area":"Redes"}` | 201 e professor com id 2 |

Depois de cada POST, PUT ou DELETE, faça um `GET` da lista para ver a alteração no array. Em seguida, abra o front para ver o mesmo dado na tela.

## Rotas da API (11)

| Recurso | Método | Rota | Ação |
|---|---|---|---|
| Alunos | POST | `/alunos` | Cadastrar |
| Alunos | GET | `/alunos` | Listar |
| Alunos | GET | `/alunos/:id` | Buscar por ID |
| Alunos | PUT | `/alunos/:id` | Atualizar |
| Alunos | DELETE | `/alunos/:id` | Excluir |
| Cursos | GET | `/cursos` | Listar |
| Cursos | GET | `/cursos/:id` | Buscar por ID |
| Cursos | POST | `/cursos` | Cadastrar |
| Professores | GET | `/professores` | Listar |
| Professores | GET | `/professores/:id` | Buscar por ID |
| Professores | POST | `/professores` | Cadastrar |

Campos: **aluno** `id, nome, curso`, **curso** `id, nome, duracao`, **professor** `id, nome, area`. O `id` é sempre gerado pelo servidor.

### Onde está cada conceito no código

| Conceito | Onde |
|---|---|
| `express.json()` e `cors()` | `backend/index.js`, início do arquivo |
| `req.body` | rotas POST e PUT |
| `req.params` + `Number()` | rotas com `:id` |
| `find()` | GET por id e PUT |
| `findIndex()` + `splice()` | `DELETE /alunos/:id` |
| `push()` | rotas POST |
| `res.json()` | todas as rotas |
| `"use client"`, `useState`, `useEffect`, `fetch`, `map()` | `frontend/app/*/page.jsx` |
| Props | `AlunoCard`, `CursoCard`, `ProfessorCard` |

## Divisão do trabalho

O projeto tem 3 partes. Cada integrante ficou responsável por uma e consegue explicá-la do começo ao fim.

| Integrante | Parte | Onde está no código |
|---|---|---|
| **Gabriel Minerva Castro** | **Backend 1:** base da API e CRUD de alunos | `backend/index.js` (configuração, array `alunos`, 5 rotas `/alunos`) |
| **Francisco Thomas de Souza Rodrigues** | **Backend 2:** cursos, professores e testes | `backend/index.js` (arrays `cursos` e `professores`, 6 rotas) e testes no Thunder Client |
| **Kaio Victor Castro Do Carmo** | **Frontend:** telas e consumo da API | pasta `frontend/` inteira |

### O que cada um explica

**Gabriel (base e alunos)**
- Como o Express é configurado: ES Modules, `express.json()`, `cors()` e `app.listen()` na porta 3001.
- Por que o `id` é gerado pelo servidor.
- As 5 rotas de alunos e o caminho de cada uma:
  - POST: `req.body` e `push()`.
  - GET por id: `req.params`, `Number()` e `find()`.
  - PUT: `find()` e atribuição dos novos valores.
  - DELETE: `findIndex()` e `splice()`.

**Francisco (cursos, professores e testes)**
- As 6 rotas de cursos e professores (GET, GET por id e POST) e por que elas não têm PUT nem DELETE.
- Como testou cada rota no Thunder Client, conferindo status, JSON, id gerado e alteração no array.
- Como confirmou que o front mostra os mesmos dados que a API devolve.

**Kaio (frontend)**
- Como o fluxo funciona em cada página: `useEffect` dispara o `fetch`, o `useState` guarda a resposta, o `map()` percorre a lista e cada item vira um card por props.
- Por que as páginas têm `"use client"`.
- Por que o CORS é necessário (front na porta 3000 e API na 3001).
- Os componentes `AlunoCard`, `CursoCard` e `ProfessorCard`.

## Checklist do escopo

**Backend**
- [x] Node.js, Express, ES Modules e `express.json()`
- [x] 3 arrays de objetos
- [x] 5 rotas de alunos
- [x] GET, GET por id e POST de cursos
- [x] GET, GET por id e POST de professores
- [x] Testado no Thunder Client

**Frontend**
- [x] Projeto Next.js com App Router
- [x] Home com acesso às 3 páginas
- [x] `AlunoCard`, `CursoCard` e `ProfessorCard`
- [x] `GET /alunos`, `GET /cursos` e `GET /professores` com `fetch()`
- [x] Dados renderizados com `map()`
- [x] Nenhum array de dados dentro do Next.js

## Solução de problemas

| Problema | Causa e solução |
|---|---|
| "Não foi possível falar com a API" | O backend não está rodando. Rode `npm run dev` na pasta `backend` |
| Porta 3000 ou 3001 em uso | Feche o processo que usa a porta ou o outro terminal já aberto |
| Erro de versão do Node | Atualize para Node 20.9 ou superior |
| Dados voltaram ao início | Normal: os dados ficam em memória e reiniciam com o backend |
