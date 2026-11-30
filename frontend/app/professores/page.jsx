"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import ProfessorCard from "@/components/ProfessorCard";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import { Carregando, Erro, Vazio } from "@/components/Estado";
import Modal from "@/components/Modal";
import Formulario from "@/components/Formulario";
import PainelApi from "@/components/PainelApi";
import Passos from "@/components/Passos";
import { API_URL } from "@/lib/api";

const campos = [
  { nome: "nome", rotulo: "Nome", placeholder: "Ex.: Ronaldo Cysne" },
  { nome: "area", rotulo: "Área", placeholder: "Ex.: Front End" },
];

export default function PaginaProfessores() {
  const [professores, setProfessores] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [novo, setNovo] = useState(false);
  const [historico, setHistorico] = useState([]);

  function registrar(metodo, caminho, res) {
    const item = { metodo, url: `${API_URL}${caminho}`, status: res?.status, ok: res?.ok };
    setHistorico((antigo) => [item, ...antigo].slice(0, 4));
  }

  // GET /professores
  function carregar() {
    fetch(`${API_URL}/professores`)
      .then((res) => {
        registrar("GET", "/professores", res);
        return res.json();
      })
      .then((dados) => setProfessores(dados))
      .catch(() => {
        setErro(true);
        registrar("GET", "/professores", null);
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

  // POST /professores
  async function cadastrar(valores) {
    const res = await fetch(`${API_URL}/professores`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(valores),
    });
    registrar("POST", "/professores", res);
    if (!res.ok) throw new Error((await res.json()).erro);
    setNovo(false);
    carregar();
  }

  return (
    <section className="pagina">
      <CabecalhoPagina
        etiqueta="Módulo"
        titulo="Professores"
        descricao="O corpo docente, vindo da API."
      >
        <button type="button" className="btn" onClick={() => setNovo(true)}>
          <Plus size={16} /> Novo professor
        </button>
      </CabecalhoPagina>

      <Passos
        passos={[
          <>Os cards abaixo vêm da API (GET /professores).</>,
          <>Clique em <b>Novo professor</b> e preencha para cadastrar (POST).</>,
          <>Veja abaixo a requisição que foi enviada à API.</>,
        ]}
      />
      <PainelApi historico={historico} />

      {carregando ? (
        <Carregando />
      ) : erro ? (
        <Erro onTentar={tentarDeNovo} />
      ) : professores.length === 0 ? (
        <Vazio texto="Nenhum professor cadastrado ainda." />
      ) : (
        <div className="grade-cards">
          {professores.map((professor, i) => (
            <motion.div
              key={professor.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <ProfessorCard professor={professor} />
            </motion.div>
          ))}
        </div>
      )}

      <Modal aberto={novo} titulo="Novo professor" onFechar={() => setNovo(false)}>
        {novo && (
          <Formulario
            campos={campos}
            inicial={{ nome: "", area: "" }}
            rotuloBotao="Cadastrar"
            onEnviar={cadastrar}
            onCancelar={() => setNovo(false)}
          />
        )}
      </Modal>
    </section>
  );
}
