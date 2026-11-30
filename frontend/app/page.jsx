"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import { API_URL } from "@/lib/api";

const blocos = [
  {
    chave: "alunos",
    titulo: "ALUNOS",
    texto: "Cadastro, edição e exclusão de alunos.",
    href: "/alunos",
  },
  {
    chave: "cursos",
    titulo: "CURSOS",
    texto: "Os cursos oferecidos e a duração de cada um.",
    href: "/cursos",
  },
  {
    chave: "professores",
    titulo: "PROFESSORES",
    texto: "O corpo docente e as áreas de atuação.",
    href: "/professores",
  },
];

export default function Home() {
  const [totais, setTotais] = useState({});
  const [apiOnline, setApiOnline] = useState(null);

  useEffect(() => {
    // Busca cada lista na API so para mostrar a quantidade em cada bloco
    Promise.all(
      blocos.map((b) =>
        fetch(`${API_URL}/${b.chave}`)
          .then((r) => r.json())
          .then((dados) => [b.chave, dados.length])
      )
    )
      .then((pares) => {
        setTotais(Object.fromEntries(pares));
        setApiOnline(true);
      })
      .catch(() => setApiOnline(false));
  }, []);

  return (
    <>
      <Hero />
      <section id="modulos" className="secao">
        <div className="secao-topo">
          <h2>Módulos</h2>
          <span className={`status ${apiOnline === false ? "off" : apiOnline ? "on" : ""}`}>
            <i /> API {apiOnline === false ? "offline" : apiOnline ? "online" : "conectando"}
          </span>
        </div>
        <ul className="indice">
          {blocos.map((b, i) => (
            <motion.li
              key={b.chave}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Link href={b.href} className="indice-linha">
                <span className="indice-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="indice-nome">{b.titulo}</span>
                <span className="indice-desc">{b.texto}</span>
                <span className="indice-qtd">{totais[b.chave] ?? "-"}</span>
                <span className="indice-acao">Visualizar →</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="secao como-testar">
        <div className="secao-topo">
          <h2>Como testar</h2>
        </div>
        <ol className="passos-grandes">
          <li>
            <span>1</span>
            <h3>Abra um módulo</h3>
            <p>Clique em Alunos, Cursos ou Professores. A lista vem da API Express.</p>
          </li>
          <li>
            <span>2</span>
            <h3>Cadastre algo novo</h3>
            <p>Use o botão &quot;Novo&quot; no topo da página, preencha e confirme.</p>
          </li>
          <li>
            <span>3</span>
            <h3>Acompanhe a API</h3>
            <p>Cada página mostra a requisição enviada e a resposta (200, 201, 404...).</p>
          </li>
        </ol>
      </section>
    </>
  );
}
