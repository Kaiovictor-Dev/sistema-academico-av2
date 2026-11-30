"use client";

import { motion } from "framer-motion";

export default function CabecalhoPagina({ etiqueta, titulo, descricao, children }) {
  return (
    <motion.div
      className="cab-pagina"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div>
        <span className="etiqueta">{etiqueta}</span>
        <h1>{titulo}</h1>
        <p>{descricao}</p>
      </div>
      {children}
    </motion.div>
  );
}
