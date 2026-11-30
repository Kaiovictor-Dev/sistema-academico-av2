"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import { API_URL } from "@/lib/api";

const modulos = [
  { rota: "alunos", titulo: "ALUNOS", texto: "Cadastro, edição e exclusão de alunos." },
  { rota: "cursos", titulo: "CURSOS", texto: "As matérias e a duração de cada uma." },
  { rota: "professores", titulo: "PROFESSORES", texto: "Os professores e as áreas em que atuam." },
];

export default function Home() {
  const [totais, setTotais] = useState({});
  const [online, setOnline] = useState(null);

  useEffect(() => {
    // busca as 3 listas so pra mostrar quantos registros tem em cada
    Promise.all(
      modulos.map((m) =>
        fetch(`${API_URL}/${m.rota}`)
          .then((res) => res.json())
          .then((dados) => [m.rota, dados.length])
      )
    )
      .then((pares) => {
        setTotais(Object.fromEntries(pares));
        setOnline(true);
      })
      .catch(() => setOnline(false));
  }, []);

  let textoStatus = "conectando";
  if (online === true) textoStatus = "online";
  if (online === false) textoStatus = "offline";

  return (
    <>
      <Hero />

      <section id="modulos" className="secao">
        <div className="secao-topo">
          <h2>Módulos</h2>
          <span className={`status ${textoStatus}`}>
            <i /> API {textoStatus}
          </span>
        </div>

        <ul className="indice">
          {modulos.map((m, i) => (
            <li key={m.rota}>
              <Link href={`/${m.rota}`} className="indice-linha">
                <span className="indice-num">0{i + 1}</span>
                <span className="indice-nome">{m.titulo}</span>
                <span className="indice-desc">{m.texto}</span>
                <span className="indice-qtd">{totais[m.rota] ?? "-"}</span>
                <span className="indice-acao">Visualizar →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="secao">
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
            <h3>Cadastre algo</h3>
            <p>Use o botão &quot;Novo&quot; no topo da página, preencha e confirme.</p>
          </li>
          <li>
            <span>3</span>
            <h3>Veja a API</h3>
            <p>A página mostra a requisição enviada e a resposta (200, 201, 404...).</p>
          </li>
        </ol>
      </section>
    </>
  );
}
