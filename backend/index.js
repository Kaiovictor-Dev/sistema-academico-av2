// AV2 Projeto Integrado - Sistema Academico Simplificado
// Grupo: Francisco Thomas de Souza Rodrigues (56054500)
//        Gabriel Minerva Castro (56054168)
//        Kaio Victor Castro Do Carmo (56054193)
//
// Fluxo: ARRAY -> EXPRESS (rotas) -> JSON -> FETCH -> REACT -> TELA

import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// ---------------------------------------------------------------
// DADOS EM MEMORIA (sem banco de dados)
// ---------------------------------------------------------------
const alunos = [
  { id: 1, nome: "Ana", curso: "Front End" },
  { id: 2, nome: "Carlos", curso: "Back End" },
  { id: 3, nome: "Marina", curso: "Front End" },
];

const cursos = [
  { id: 1, nome: "Front End", duracao: "1 semestre" },
  { id: 2, nome: "Back End", duracao: "1 semestre" },
];

const professores = [
  { id: 1, nome: "Ronaldo Cysne", area: "Front End e Back End" },
];

// O id e sempre gerado pelo servidor (maior id existente + 1)
const proximoId = (lista) =>
  lista.length ? Math.max(...lista.map((item) => item.id)) + 1 : 1;

app.get("/", (req, res) => {
  res.json({
    api: "Sistema Academico Simplificado",
    rotas: ["/alunos", "/cursos", "/professores"],
  });
});

// ---------------------------------------------------------------
// ALUNOS - CRUD completo (5 rotas)
// ---------------------------------------------------------------

// POST /alunos -> cadastrar
app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;
  if (!nome || !curso) {
    return res.status(400).json({ erro: "Informe nome e curso" });
  }
  const novoAluno = { id: proximoId(alunos), nome, curso };
  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

// GET /alunos -> listar
app.get("/alunos", (req, res) => {
  res.json(alunos);
});

// GET /alunos/:id -> buscar por ID
app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((a) => a.id === id);
  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }
  res.json(aluno);
});

// PUT /alunos/:id -> atualizar
app.put("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((a) => a.id === id);
  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }
  const { nome, curso } = req.body;
  if (nome) aluno.nome = nome;
  if (curso) aluno.curso = curso;
  res.json(aluno);
});

// DELETE /alunos/:id -> excluir
app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = alunos.findIndex((a) => a.id === id);
  if (indice === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }
  const [removido] = alunos.splice(indice, 1);
  res.json({ mensagem: "Aluno excluído com sucesso", aluno: removido });
});

// ---------------------------------------------------------------
// CURSOS (3 rotas)
// ---------------------------------------------------------------
app.get("/cursos", (req, res) => {
  res.json(cursos);
});

app.get("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find((c) => c.id === id);
  if (!curso) {
    return res.status(404).json({ erro: "Curso não encontrado" });
  }
  res.json(curso);
});

app.post("/cursos", (req, res) => {
  const { nome, duracao } = req.body;
  if (!nome || !duracao) {
    return res.status(400).json({ erro: "Informe nome e duracao" });
  }
  const novoCurso = { id: proximoId(cursos), nome, duracao };
  cursos.push(novoCurso);
  res.status(201).json(novoCurso);
});

// ---------------------------------------------------------------
// PROFESSORES (3 rotas)
// ---------------------------------------------------------------
app.get("/professores", (req, res) => {
  res.json(professores);
});

app.get("/professores/:id", (req, res) => {
  const id = Number(req.params.id);
  const professor = professores.find((p) => p.id === id);
  if (!professor) {
    return res.status(404).json({ erro: "Professor não encontrado" });
  }
  res.json(professor);
});

app.post("/professores", (req, res) => {
  const { nome, area } = req.body;
  if (!nome || !area) {
    return res.status(400).json({ erro: "Informe nome e area" });
  }
  const novoProfessor = { id: proximoId(professores), nome, area };
  professores.push(novoProfessor);
  res.status(201).json(novoProfessor);
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
