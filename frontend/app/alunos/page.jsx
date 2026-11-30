"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import AlunoCard from "@/components/AlunoCard";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import { Carregando, Erro, Vazio } from "@/components/Estado";
import Modal from "@/components/Modal";
import Formulario from "@/components/Formulario";
import PainelApi from "@/components/PainelApi";
import Passos from "@/components/Passos";
import { API_URL } from "@/lib/api";

export default function PaginaAlunos() {
  const [alunos, setAlunos] = useState([]);
  const [nomesCursos, setNomesCursos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [historico, setHistorico] = useState([]);

  // editando: null = modal fechado, {} = aluno novo, {id, ...} = editando esse aluno
  const [editando, setEditando] = useState(null);
  const [excluindo, setExcluindo] = useState(null);

  function registrar(metodo, caminho, res) {
    const item = { metodo, url: API_URL + caminho, status: res?.status, ok: res?.ok };
    setHistorico((antigo) => [item, ...antigo].slice(0, 4));
  }

  // GET /alunos
  function carregar() {
    fetch(`${API_URL}/alunos`)
      .then((res) => {
        registrar("GET", "/alunos", res);
        return res.json();
      })
      .then((dados) => setAlunos(dados))
      .catch(() => {
        setErro(true);
        registrar("GET", "/alunos", null);
      })
      .finally(() => setCarregando(false));
  }

  useEffect(() => {
    carregar();

    // as opcoes do dropdown de curso tambem vem da API
    fetch(`${API_URL}/cursos`)
      .then((res) => res.json())
      .then((dados) => setNomesCursos(dados.map((c) => c.nome)))
      .catch(() => {});
  }, []);

  function tentarDeNovo() {
    setCarregando(true);
    setErro(false);
    carregar();
  }

  // POST /alunos (aluno novo) ou PUT /alunos/:id (editando)
  async function salvar(valores) {
    const novo = !editando.id;
    const caminho = novo ? "/alunos" : "/alunos/" + editando.id;

    const res = await fetch(API_URL + caminho, {
      method: novo ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(valores),
    });
    registrar(novo ? "POST" : "PUT", caminho, res);

    if (!res.ok) {
      const dados = await res.json();
      throw new Error(dados.erro);
    }

    setEditando(null);
    carregar();
  }

  // DELETE /alunos/:id
  async function excluir() {
    const caminho = "/alunos/" + excluindo.id;
    const res = await fetch(API_URL + caminho, { method: "DELETE" });
    registrar("DELETE", caminho, res);

    setExcluindo(null);
    carregar();
  }

  // se o aluno tem um curso que nao esta na lista, adiciona pra nao sumir ao editar
  let opcoesCurso = nomesCursos;
  if (editando?.curso && !nomesCursos.includes(editando.curso)) {
    opcoesCurso = [editando.curso, ...nomesCursos];
  }

  const campos = [
    { nome: "nome", rotulo: "Nome", placeholder: "Ex.: Ana" },
    { nome: "curso", rotulo: "Curso", placeholder: "Selecione o curso", opcoes: opcoesCurso },
  ];

  return (
    <section className="pagina">
      <CabecalhoPagina
        etiqueta="Módulo"
        titulo="Alunos"
        descricao="Cadastro, edição e exclusão de alunos pela API."
      >
        <button type="button" className="btn" onClick={() => setEditando({})}>
          <Plus size={16} /> Novo aluno
        </button>
      </CabecalhoPagina>

      <Passos
        passos={[
          <>Clique em <b>Novo aluno</b>, preencha e confirme (POST).</>,
          <>Use <b>Editar</b> ou <b>Excluir</b> em qualquer card (PUT e DELETE).</>,
          <>Veja abaixo a requisição que foi enviada para a API.</>,
        ]}
      />
      <PainelApi historico={historico} />

      {carregando ? (
        <Carregando />
      ) : erro ? (
        <Erro onTentar={tentarDeNovo} />
      ) : alunos.length === 0 ? (
        <Vazio texto="Nenhum aluno cadastrado. Clique em Novo aluno." />
      ) : (
        <div className="grade-cards">
          {alunos.map((aluno) => (
            <AlunoCard
              key={aluno.id}
              aluno={aluno}
              onEditar={setEditando}
              onExcluir={setExcluindo}
            />
          ))}
        </div>
      )}

      <Modal
        aberto={editando !== null}
        titulo={editando?.id ? "Editar aluno" : "Novo aluno"}
        onFechar={() => setEditando(null)}
      >
        {editando && (
          <Formulario
            key={editando.id ?? "novo"}
            campos={campos}
            inicial={{ nome: editando.nome ?? "", curso: editando.curso ?? "" }}
            rotuloBotao={editando.id ? "Salvar" : "Cadastrar"}
            onEnviar={salvar}
            onCancelar={() => setEditando(null)}
          />
        )}
      </Modal>

      <Modal aberto={excluindo !== null} titulo="Excluir aluno" onFechar={() => setExcluindo(null)}>
        <p className="modal-texto">
          Deseja excluir <strong>{excluindo?.nome}</strong>? Não dá para desfazer.
        </p>
        <div className="form-acoes">
          <button type="button" className="btn btn-sec" onClick={() => setExcluindo(null)}>
            Cancelar
          </button>
          <button type="button" className="btn btn-perigo" onClick={excluir}>
            Excluir
          </button>
        </div>
      </Modal>
    </section>
  );
}
