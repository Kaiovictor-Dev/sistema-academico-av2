# Sistema Acadêmico Simplificado

Projeto da AV2 (Projeto Integrado), UNI7, 4º semestre de Sistemas de Informação.

É uma API feita com Node.js e Express (os dados ficam em arrays na memória, sem banco de dados) e um front-end em Next.js que consome essa API e mostra alunos, cursos e professores na tela.

O caminho dos dados é: array, rota do Express, JSON, `fetch`, estado do React e tela.

O trabalho junta as duas matérias do semestre, **Front End** e **Back End**, que são dadas pelo mesmo professor, o **Ronaldo Cysne**. Por isso ele é o professor cadastrado no sistema e as duas matérias aparecem na lista de cursos, junto com outras matérias da área de programação e sistemas de informação.

## Grupo

| Nome | RA | GitHub |
|---|---|---|
| Francisco Thomas de Souza Rodrigues | 56054500 | [thomasd777](https://github.com/thomasd777) |
| Gabriel Minerva Castro | 56054168 | [Minervacoder](https://github.com/Minervacoder) |
| Kaio Victor Castro Do Carmo | 56054193 | [Kaiovictor-Dev](https://github.com/Kaiovictor-Dev) |

## Tecnologias

- Backend: Node.js, Express e CORS (porta 3001)
- Frontend: Next.js (App Router), React, three.js e framer-motion (porta 3000)

## Estrutura

```
backend/
  index.js            arrays, rotas e o app.listen
  package.json
frontend/
  app/
    page.jsx          Home
    alunos/page.jsx
    cursos/page.jsx
    professores/page.jsx
  components/
    AlunoCard.jsx
    CursoCard.jsx
    ProfessorCard.jsx
    (e os outros componentes de apoio)
```

## Como rodar

Precisa do Node.js 20.9 ou mais novo (`node -v` mostra a versão). Na primeira vez o front baixa uma fonte do Google Fonts, então é preciso internet.

1. Clonar o projeto:

```bash
git clone https://github.com/Kaiovictor-Dev/sistema-academico-av2.git
cd sistema-academico-av2
```

2. Abrir um terminal e subir o backend:

```bash
cd backend
npm install
npm run dev
```

Vai aparecer `Servidor rodando em http://localhost:3001`. Deixa esse terminal aberto.

3. Abrir um segundo terminal e subir o frontend:

```bash
cd frontend
npm install
npm run dev
```

4. Abrir http://localhost:3000 no navegador.

O backend tem que estar ligado antes de abrir o front. Se não estiver, as páginas mostram "Não foi possível conectar com a API" e um botão para tentar de novo.

## Como testar

### Pelo front

1. Na Home os três blocos (Alunos, Cursos e Professores) mostram quantos registros existem. Esse número vem da API, e o "API online" fica verde.
2. Clique em **Visualizar** em cada bloco para ver os cards.
3. Em **Alunos**, clique em **Novo aluno**, digite o nome, escolha o curso no dropdown e cadastre (POST). Depois teste **Editar** (PUT) e **Excluir** (DELETE) em um card.
4. Em **Cursos** e **Professores** o botão **Novo** cadastra (POST).
5. Em todas as páginas tem uma faixa preta com as últimas requisições feitas, mostrando o método, a URL e o status, por exemplo `POST http://localhost:3001/alunos 201 OK`.

### Pelo Thunder Client

Com o backend rodando, testamos cada rota olhando o status, o JSON que volta, o id gerado e se o array mudou.

1. `GET http://localhost:3001/alunos` deve dar 200 e a lista de alunos.
2. `POST http://localhost:3001/alunos` com o body `{"nome":"Bia","curso":"Front End"}` deve dar 201 e voltar a Bia com id 4.
3. `GET http://localhost:3001/alunos/4` deve dar 200 e voltar a Bia.
4. `PUT http://localhost:3001/alunos/4` com o body `{"nome":"Beatriz","curso":"Back End"}` deve dar 200 e voltar o aluno atualizado.
5. `DELETE http://localhost:3001/alunos/4` deve dar 200 e uma mensagem de exclusão.
6. `GET http://localhost:3001/alunos/99` deve dar 404 (não existe).
7. `POST http://localhost:3001/alunos` com o body `{}` deve dar 400 (faltou nome e curso).
8. `GET http://localhost:3001/cursos` deve dar 200 e a lista de cursos.
9. `GET http://localhost:3001/cursos/1` deve dar 200 e voltar o curso Front End.
10. `POST http://localhost:3001/cursos` com o body `{"nome":"Computação em Nuvem","duracao":"1 semestre"}` deve dar 201 e voltar o curso com id 13.
11. `GET http://localhost:3001/professores` deve dar 200 e a lista de professores.
12. `GET http://localhost:3001/professores/1` deve dar 200 e voltar o Ronaldo Cysne.
13. `POST http://localhost:3001/professores` com o body `{"nome":"Maria","area":"Redes"}` deve dar 201 e voltar a professora com id 2.

Depois de cada POST, PUT ou DELETE vale fazer um GET da lista para ver o array mudando, e depois abrir o front para ver o mesmo dado na tela.

## Rotas

| Recurso | Método | Rota | O que faz |
|---|---|---|---|
| Alunos | POST | `/alunos` | cadastra |
| Alunos | GET | `/alunos` | lista |
| Alunos | GET | `/alunos/:id` | busca por id |
| Alunos | PUT | `/alunos/:id` | atualiza |
| Alunos | DELETE | `/alunos/:id` | exclui |
| Cursos | GET | `/cursos` | lista |
| Cursos | GET | `/cursos/:id` | busca por id |
| Cursos | POST | `/cursos` | cadastra |
| Professores | GET | `/professores` | lista |
| Professores | GET | `/professores/:id` | busca por id |
| Professores | POST | `/professores` | cadastra |

Campos: aluno (`id`, `nome`, `curso`), curso (`id`, `nome`, `duracao`) e professor (`id`, `nome`, `area`). O `id` é sempre gerado pelo servidor.

No `backend/index.js` dá para achar:

- `express.json()` e `cors()` no começo do arquivo
- `req.body` nas rotas POST e PUT
- `req.params` e `Number()` nas rotas com `:id`
- `find()` no GET por id e no PUT
- `findIndex()` e `splice()` no DELETE de alunos
- `push()` nas rotas POST
- `res.json()` em todas as rotas

No front, as páginas em `frontend/app/` usam `"use client"`, `useState`, `useEffect`, `fetch` e `map()`, e passam os dados por props para os cards.

## Divisão do trabalho

| Quem | O que ficou com ele | Onde |
|---|---|---|
| Gabriel Minerva Castro | Base do backend e CRUD de alunos | `backend/index.js` (configuração, array de alunos e as 5 rotas `/alunos`) |
| Francisco Thomas de Souza Rodrigues | Rotas de cursos e professores e os testes | `backend/index.js` (arrays de cursos e professores, 6 rotas) e Thunder Client |
| Kaio Victor Castro Do Carmo | Frontend | pasta `frontend/` |

O que cada um explica:

**Gabriel**
- Como o Express é configurado: ES Modules, `express.json()`, `cors()` e `app.listen()` na porta 3001.
- Por que o `id` é gerado pelo servidor.
- As 5 rotas de alunos: o POST usa `req.body` e `push()`, o GET por id usa `req.params`, `Number()` e `find()`, o PUT usa `find()` e atribui os valores novos, e o DELETE usa `findIndex()` e `splice()`.

**Francisco**
- As 6 rotas de cursos e professores (GET, GET por id e POST) e por que elas não têm PUT nem DELETE.
- Como testou cada rota no Thunder Client olhando status, JSON, id gerado e a mudança no array.
- Como conferiu que o front mostra os mesmos dados que a API devolve.

**Kaio**
- O fluxo de cada página: o `useEffect` chama o `fetch`, o `useState` guarda a resposta, o `map()` percorre a lista e cada item vira um card por props.
- Por que as páginas têm `"use client"`.
- Por que precisa do CORS (o front está na porta 3000 e a API na 3001).
- Os componentes `AlunoCard`, `CursoCard` e `ProfessorCard`.

## Observações

- Os dados ficam na memória. Quando o backend reinicia, volta tudo ao que está no `index.js`.
- Se a porta 3000 ou 3001 estiver ocupada, feche o terminal antigo que está usando ela.
- O campo de curso do aluno é um dropdown feito à mão. As opções vêm da rota `GET /cursos`, então um curso novo cadastrado na página de Cursos aparece lá.
