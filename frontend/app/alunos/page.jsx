"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import AlunoCard from "@/components/AlunoCard";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import { Carregando, Erro, Vazio } from "@/components/Estado";
import Modal from "@/components/Modal";
import Formulario from "@/components/Formulario";
import PainelApi from "@/components/PainelApi";
import Passos from "@/components/Passos";
import { API_URL } from "@/lib/api";

const campos = [
  { nome: "nome", rotulo: "Nome", placeholder: "Ex.: Ana" },
  { nome: "curso", rotulo: "Curso", placeholder: "Front End ou Back End" },
];

export default function PaginaAlunos() {
  const [alunos, setAlunos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [historico, setHistorico] = useState([]);
  // null = modal fechado, {} = novo aluno, {id,...} = editando
  const [editando, setEditando] = useState(null);
  const [excluindo, setExcluindo] = useState(null);

  // Guarda as ultimas requisicoes para mostrar no painel
  function registrar(metodo, caminho, res) {
    const item = { metodo, url: `${API_URL}${caminho}`, status: res?.status, ok: res?.ok };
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Botao "Tentar novamente": volta ao estado de carregando e busca de novo
  function tentarDeNovo() {
    setCarregando(true);
    setErro(false);
    carregar();
  }

  // POST /alunos ou PUT /alunos/:id
  async function salvar(valores) {
    const novo = !editando.id;
    const caminho = novo ? "/alunos" : `/alunos/${editando.id}`;
    const res = await fetch(`${API_URL}${caminho}`, {
      method: novo ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(valores),
    });
    registrar(novo ? "POST" : "PUT", caminho, res);
    if (!res.ok) throw new Error((await res.json()).erro);
    setEditando(null);
    carregar();
  }

  // DELETE /alunos/:id
  async function excluir() {
    const caminho = `/alunos/${excluindo.id}`;
    const res = await fetch(`${API_URL}${caminho}`, { method: "DELETE" });
    registrar("DELETE", caminho, res);
    setExcluindo(null);
    carregar();
  }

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
          <>Veja abaixo a requisição que foi enviada à API.</>,
        ]}
      />
      <PainelApi historico={historico} />

      {carregando ? (
        <Carregando />
      ) : erro ? (
        <Erro onTentar={tentarDeNovo} />
      ) : alunos.length === 0 ? (
        <Vazio texto="Nenhum aluno cadastrado ainda. Clique em Novo aluno." />
      ) : (
        <div className="grade-cards">
          <AnimatePresence mode="popLayout">
            {alunos.map((aluno, i) => (
              <motion.div
                key={aluno.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <AlunoCard aluno={aluno} onEditar={setEditando} onExcluir={setExcluindo} />
              </motion.div>
            ))}
          </AnimatePresence>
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
            rotuloBotao={editando.id ? "Salvar alterações" : "Cadastrar"}
            onEnviar={salvar}
            onCancelar={() => setEditando(null)}
          />
        )}
      </Modal>

      <Modal aberto={excluindo !== null} titulo="Excluir aluno" onFechar={() => setExcluindo(null)}>
        <p className="modal-texto">
          Tem certeza que deseja excluir <strong>{excluindo?.nome}</strong>? Essa ação não pode
          ser desfeita.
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
