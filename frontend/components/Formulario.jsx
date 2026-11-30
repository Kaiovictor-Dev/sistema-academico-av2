"use client";

import { useState } from "react";

// Formulario generico: campos = [{ nome, rotulo, placeholder }]
export default function Formulario({ campos, inicial, rotuloBotao, onEnviar, onCancelar }) {
  const [valores, setValores] = useState(inicial);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setErro("");
    try {
      await onEnviar(valores);
    } catch (err) {
      setErro(err.message || "Erro ao salvar");
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} className="form">
      {campos.map((c, i) => (
        <label key={c.nome} className="campo">
          <span>{c.rotulo}</span>
          <input
            required
            autoFocus={i === 0}
            value={valores[c.nome]}
            placeholder={c.placeholder}
            onChange={(e) => setValores({ ...valores, [c.nome]: e.target.value })}
          />
        </label>
      ))}
      {erro && <p className="form-erro">{erro}</p>}
      <div className="form-acoes">
        <button type="button" className="btn btn-sec" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="btn" disabled={enviando}>
          {enviando ? "Salvando..." : rotuloBotao}
        </button>
      </div>
    </form>
  );
}
