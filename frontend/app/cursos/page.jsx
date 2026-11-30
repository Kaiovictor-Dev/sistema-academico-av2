"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import CursoCard from "@/components/CursoCard";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import { Carregando, Erro, Vazio } from "@/components/Estado";
import Modal from "@/components/Modal";
import Formulario from "@/components/Formulario";
import PainelApi from "@/components/PainelApi";
import Passos from "@/components/Passos";
import { API_URL } from "@/lib/api";

const campos = [
  { nome: "nome", rotulo: "Nome do curso", placeholder: "Ex.: Banco de Dados" },
  { nome: "duracao", rotulo: "Duração", placeholder: "Ex.: 1 semestre" },
];

export default function PaginaCursos() {
  const [cursos, setCursos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [novo, setNovo] = useState(false);
  const [historico, setHistorico] = useState([]);

  function registrar(metodo, caminho, res) {
    const item = { metodo, url: `${API_URL}${caminho}`, status: res?.status, ok: res?.ok };
    setHistorico((antigo) => [item, ...antigo].slice(0, 4));
  }

  // GET /cursos
  function carregar() {
    fetch(`${API_URL}/cursos`)
      .then((res) => {
        registrar("GET", "/cursos", res);
        return res.json();
      })
      .then((dados) => setCursos(dados))
      .catch(() => {
        setErro(true);
        registrar("GET", "/cursos", null);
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

  // POST /cursos
  async function cadastrar(valores) {
    const res = await fetch(`${API_URL}/cursos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(valores),
    });
    registrar("POST", "/cursos", res);
    if (!res.ok) throw new Error((await res.json()).erro);
    setNovo(false);
    carregar();
  }

  return (
    <section className="pagina">
      <CabecalhoPagina
        etiqueta="Módulo"
        titulo="Cursos"
        descricao="Os cursos disponíveis, vindos da API."
      >
        <button type="button" className="btn" onClick={() => setNovo(true)}>
          <Plus size={16} /> Novo curso
        </button>
      </CabecalhoPagina>

      <Passos
        passos={[
          <>Os cards abaixo vêm da API (GET /cursos).</>,
          <>Clique em <b>Novo curso</b> e preencha para cadastrar (POST).</>,
          <>Veja abaixo a requisição que foi enviada à API.</>,
        ]}
      />
      <PainelApi historico={historico} />

      {carregando ? (
        <Carregando />
      ) : erro ? (
        <Erro onTentar={tentarDeNovo} />
      ) : cursos.length === 0 ? (
        <Vazio texto="Nenhum curso cadastrado ainda." />
      ) : (
        <div className="grade-cards">
          {cursos.map((curso, i) => (
            <motion.div
              key={curso.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <CursoCard curso={curso} />
            </motion.div>
          ))}
        </div>
      )}

      <Modal aberto={novo} titulo="Novo curso" onFechar={() => setNovo(false)}>
        {novo && (
          <Formulario
            campos={campos}
            inicial={{ nome: "", duracao: "" }}
            rotuloBotao="Cadastrar"
            onEnviar={cadastrar}
            onCancelar={() => setNovo(false)}
          />
        )}
      </Modal>
    </section>
  );
}
