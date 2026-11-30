"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";

// three.js so roda no navegador
const Cena3D = dynamic(() => import("./Cena3D"), { ssr: false });

const entrada = (atraso) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: atraso, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-texto">
        <motion.p className="rotulo" {...entrada(0)}>
          AV2 Projeto Integrado
        </motion.p>
        <motion.h1 {...entrada(0.08)}>
          Sistema
          <br />
          Acadêmico
        </motion.h1>
        <motion.p className="hero-desc" {...entrada(0.16)}>
          Alunos, cursos e professores servidos por uma API em Node.js e Express e
          exibidos por um front em Next.js.
        </motion.p>
        <motion.div className="hero-acoes" {...entrada(0.24)}>
          <Link href="/alunos" className="btn">
            Ver alunos
          </Link>
          <a href="#modulos" className="link-sub">
            Ir para os módulos
          </a>
        </motion.div>
        <motion.p className="fluxo" {...entrada(0.36)}>
          array → express → json → fetch → react → tela
        </motion.p>
      </div>
      <motion.div
        className="hero-3d"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        aria-hidden="true"
      >
        <Cena3D />
      </motion.div>
    </section>
  );
}
