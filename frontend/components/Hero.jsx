"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";

// o three.js so funciona no navegador, por isso ssr: false
const Cena3D = dynamic(() => import("./Cena3D"), { ssr: false });

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-texto">
        <p className="rotulo">AV2 Projeto Integrado</p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Sistema
          <br />
          Acadêmico
        </motion.h1>

        <p className="hero-desc">
          Alunos, cursos e professores vindos de uma API em Node.js e Express, mostrados por
          um front-end em Next.js.
        </p>

        <div className="hero-acoes">
          <Link href="/alunos" className="btn">
            Ver alunos
          </Link>
          <a href="#modulos" className="link-sub">
            Ir para os módulos
          </a>
        </div>

        <p className="fluxo">array → express → json → fetch → react → tela</p>
      </div>

      <div className="hero-3d">
        <Cena3D />
      </div>
    </section>
  );
}
