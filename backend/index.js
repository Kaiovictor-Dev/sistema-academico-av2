// AV2 Projeto Integrado - UNI7
// Grupo: Francisco Thomas, Gabriel Minerva e Kaio Victor

import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// os dados ficam so na memoria (sem banco)
const alunos = [
  { id: 1, nome: "Ana", curso: "Front End" },
  { id: 2, nome: "Carlos", curso: "Back End" },
  { id: 3, nome: "Marina", curso: "Front End" },
];
let proximoIdAluno = 4;

const cursos = [
  { id: 1, nome: "Front End", duracao: "1 semestre" },
  { id: 2, nome: "Back End", duracao: "1 semestre" },
  { id: 3, nome: "Banco de Dados", duracao: "1 semestre" },
  { id: 4, nome: "Algoritmos e Lógica de Programação", duracao: "1 semestre" },
  { id: 5, nome: "Estrutura de Dados", duracao: "1 semestre" },
  { id: 6, nome: "Programação Orientada a Objetos", duracao: "1 semestre" },
  { id: 7, nome: "Engenharia de Software", duracao: "1 semestre" },
  { id: 8, nome: "Análise e Projeto de Sistemas", duracao: "1 semestre" },
  { id: 9, nome: "Redes de Computadores", duracao: "1 semestre" },
  { id: 10, nome: "Sistemas Operacionais", duracao: "1 semestre" },
  { id: 11, nome: "Segurança da Informação", duracao: "1 semestre" },
  { id: 12, nome: "Inteligência Artificial", duracao: "1 semestre" },
];
let proximoIdCurso = 13;

const professores = [
  { id: 1, nome: "Ronaldo Cysne", area: "Front End e Back End" },
];
let proximoIdProfessor = 2;

// ---- ALUNOS (CRUD completo) ----

app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;

  if (!nome || !curso) {
    return res.status(400).json({ erro: "Preencha o nome e o curso" });
  }

  const aluno = { id: proximoIdAluno, nome, curso };
  proximoIdAluno++;
  alunos.push(aluno);

  res.status(201).json(aluno);
});

app.get("/alunos", (req, res) => {
  res.json(alunos);
});

app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((a) => a.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  res.json(aluno);
});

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

app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const posicao = alunos.findIndex((a) => a.id === id);

  if (posicao === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const removido = alunos.splice(posicao, 1);

  res.json({ mensagem: "Aluno excluído", aluno: removido[0] });
});

// ---- CURSOS ----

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
    return res.status(400).json({ erro: "Preencha o nome e a duração" });
  }

  const curso = { id: proximoIdCurso, nome, duracao };
  proximoIdCurso++;
  cursos.push(curso);

  res.status(201).json(curso);
});

// ---- PROFESSORES ----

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
    return res.status(400).json({ erro: "Preencha o nome e a área" });
  }

  const professor = { id: proximoIdProfessor, nome, area };
  proximoIdProfessor++;
  professores.push(professor);

  res.status(201).json(professor);
});

app.listen(3001, () => {
  console.log("Servidor rodando em http://localhost:3001");
});
